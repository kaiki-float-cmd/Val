const carrinho_rec = JSON.parse(localStorage.getItem("carrinho"));

const prods_container = document.querySelector(".produtos_container_car");
const total_container = document.querySelector(".total");


function add_prods_compra() {

    let total_cont = 0;
    let prods_container_html = '';

    Object.entries(carrinho_rec).forEach(async ([id, qtd]) => {
        console.log(id);
        console.log(qtd);

        const resp = await fetch('../Val/pegar_prods.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: id
            })
        });

        const dados = await resp.json();
        console.log(dados)

        total_cont += (dados[0][5] * qtd);

        prods_container_html += `<div class="prod_car${id} prod prod_car">
                <div class="prod_img"><img src="${dados[0][6]}"></div>
                <h2 class="titulo">${dados[0][1]}</h2>

                <div class="precos">
                    <h4 class="preco"><strong class="menor">de R$ ${(((Number(dados[0][5]) + (dados[0][5] * 20 / 100)) * qtd) / 100).toFixed(2)} por</strong> <br> R$ ${((Number(dados[0][5]) * qtd) / 100).toFixed(2)}</h4>
                    <h4 class="quant"><p> Qtd:</p> <p class="quant${id}"> ${qtd}</p></h4>
                </div>
                </div>`;

        total_container.innerHTML = (total_cont / 100).toFixed(2);
        prods_container.innerHTML = prods_container_html;
    });
}

add_prods_compra();

// const form = document.getElementById("form");

// form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const data = new FormData(form);

// const resp = await fetch('../Val/pcssa_fin_log.php', {
//     method: 'POST',
//     body: data
// });

//     const dados = await resp.json();

//     if (dados == "logado") {
//         window.location.href = 'pagamento.php';
//     }else{
//         document.querySelector(".resp").innerHTML = dados;
//     }
// })

const btn_ende = document.querySelector(".btn_ende");
const cards = {}
const valores = {}
let btn_click = false;
let ende_carreg = false;

btn_ende.addEventListener("click", async (e) => {
    e.preventDefault();

    if (btn_click) {
        document.querySelector(".endereco").style.display = 'none';
        document.querySelector(".seta_ende").style.rotate = '180deg';
        setTimeout(() => {
            btn_click = false
        }, 200)
    } else {
        const cpf = document.querySelector(".cpf_valor").innerHTML;
        const ende_modal = document.querySelector(".endereco");
        ende_modal.style.display = 'flex';

        if (!ende_carreg) {
            const resp = await fetch('../Val/buscar_ende.php', {
                method: 'POST',
                body: JSON.stringify({
                    cpf: cpf
                }),
                headers: {
                    "Content-Type": "application/json"
                }
            });

            const dados = await resp.json();
            console.log(dados);


            if (!Object.values(cards).includes(`${dados['infos']['Id']}`)) {

                ende_modal.innerHTML += `<div class="card_ende card_ende${dados['infos']['Id']}">
                            <p class="end_cep">${dados['infos']['Cep']}</p>
                            <p class="end_est">${dados['infos']['Estado']}</p>
                            <p class="end_cid">${dados['infos']['Cidade']}</p>
                            <p class="end_cid">${dados['infos']['Rua']}</p>
                            <p class="end_cid">${dados['infos']['Numero']}</p>
                        </div>`;

                click_ende(document.querySelector(".card_ende"), dados['infos']);
                cards[`c${dados['infos']['Id']}`] = dados['infos']['Id'];

            }

            ende_carreg = true;
        }

        document.querySelector(".seta_ende").style.rotate = '0deg';

        setTimeout(() => {
            btn_click = true;
        }, 200)
    }

})

function click_ende(botao, dados) {
    botao.addEventListener("click", async () => {
        if (!Object.values(valores).includes(`${dados['Id']}`)) {
            document.querySelector(".valores").innerHTML += `
                <label class="etique">
                    Estado
                    <h4 class="valor Est_valor">${dados['Estado']}</h4>
                </label>
                <label class="etique">
                    Cidade
                    <h4 class="valor Cid_valor">${dados['Cidade']}</h4>
                </label>
                <label class="etique">
                    Rua
                    <h4 class="valor Rua_valor">${dados['Rua']}</h4>
                </label>
                <label class="etique">
                    CEP
                    <h4 class="valor Cid_valor">${dados['Cep']}</h4>
                </label>
                `;

            valores[`val${dados['Id']}`] = dados['Id'];

            document.querySelector(".ende_id").value = dados['Id'];
            document.querySelector(".resp").innerHTML = 'Endereço confirmado';
        }
    })
}

const form = document.querySelector(".form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const resp = await fetch('../Val/pcssa_pagamento.php', {
        method: 'POST',
        body: data
    });

    const dados = await resp.json();

    if (dados == 'Comprado') {
        window.location.href = 'compra_apvd.php';
    }else{
        document.querySelector(".resp").innerHTML = dados;
    }
    console.log(dados);

})