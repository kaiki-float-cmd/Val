const carrinho_rec = JSON.parse(localStorage.getItem("carrinho"));
console.log(carrinho_rec);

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
                    <div class="remover_caixa"><img class="remove remove${id}" src="assets/geral/icones/mais.svg"></div>
                </div>
                </div>`;

        total_container.innerHTML = (total_cont / 100).toFixed(2);
        prods_container.innerHTML = prods_container_html;

        chamar_rem(id, qtd);
    });
}

if (Object.keys(carrinho_rec).length > 0) {
    add_prods_compra();
    add_mais_prods();
} else {
    document.querySelector(".titulo").innerHTML = 'Seu carrinho está vazio';
    document.querySelector(".compra_infos").remove();
    document.querySelector(".titulo2").innerHTML = '';
}

async function add_mais_prods() {
    const resp = await fetch("../Val/pegar_prods.php");
    const dados = await resp.json();
    console.log(dados)
    let html = '';

    for (let i = 0; i < dados["qtd"]; i++) {
        if (!Object.keys(carrinho_rec).includes(`${dados["prods"][i][0] - 1}`)) {

            html += `<div class="prod${i} prod">
            <div class="prod_img"><img src="${dados["prods"][i][6]}"></div>

            <h2 class="titulo">${dados["prods"][i][1]}</h2>

            <div class="precos">
                <h4 class="preco"><strong class="menor">de R$ ${((Number(dados["prods"][i][5]) + (dados["prods"][i][5] * 20 / 100)) / 100).toFixed(2)} por</strong> <br> R$ ${(Number(dados["prods"][i][5]) / 100).toFixed(2)}</h4>
                <h4>95,99 no pix e em até 12x no cartão</h4>
            </div>

            <div class="compra">
                <div class="cont_prod">
                    <img src="assets/geral/icones/mais.svg" class="mais${i}">
                    <input type="number" class="cont_number cont_number${i}" name="cont_number" value="1">
                    <img src="assets/geral/icones/menos.svg" class="menos${i}">
                </div>
                <button class="comprar comprar${i}">Comprar</button>
            </div>
        </div>`;

        }
    };

    document.querySelector(".mais_prods").innerHTML = html;
    captar_botoes(dados["qtd"]);

}

function captar_botoes(qtd) {
    for (let i = 0; i < qtd; i++) {
        if (document.querySelector(`.mais${i}`) && document.querySelector(`.cont_number${i}`)) {
            prod_cont(document.querySelector(`.mais${i}`), document.querySelector(`.cont_number${i}`), 'mais');
        }
        if (document.querySelector(`.menos${i}`) && document.querySelector(`.cont_number${i}`)) {
            prod_cont(document.querySelector(`.menos${i}`), document.querySelector(`.cont_number${i}`), 'menos');

        }
        if (document.querySelector(`.comprar${i}`)) {
            comprar(document.querySelector(`.comprar${i}`), i);
        }
    }
}

function prod_cont(botao, number, indica) {

    if (indica == 'mais') {
        botao.addEventListener("click", () => {
            contador = number.value;
            if (contador < 9) {
                contador++;
            }

            number.value = contador;
            console.log("aii")
        })
    } else {
        botao.addEventListener("click", () => {
            contador = number.value;
            if (contador > 1) {
                contador--;
            }

            number.value = contador;
            console.log("aii")
        })
    }
}

function comprar(botao, id) {
    botao.addEventListener("click", async () => {

        const qtd = Number(document.querySelector(`.cont_number${id}`).value);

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
        if (!carrinho_rec[id] && qtd < 10) {
            carrinho_rec[id] = qtd;

            total_container.innerHTML = total_container.innerHTML = (
                (
                    (Number(total_container.innerHTML) * 100) +
                    (Number(dados[0][5]) * qtd)
                ) / 100
            ).toFixed(2);


            if (prods_container.querySelectorAll("div").length == 0) {
                prods_container.innerHTML = '';
            }
            prods_container.innerHTML +=

                `<div class="prod_car${id} prod prod_car">
                <div class="remover_caixa"><img class="remove remove${id}" src="assets/geral/icones/mais.svg"></div>
                <div class="prod_img"><img src="${dados[0][6]}"></div>
                <h2 class="titulo">${dados[0][1]}</h2>

                <div class="precos">
                    <h4 class="preco"><strong class="menor">de R$ ${(((Number(dados[0][5]) + (dados[0][5] * 20 / 100)) * qtd) / 100).toFixed(2)} por</strong> <br> R$ ${((Number(dados[0][5]) * qtd) / 100).toFixed(2)}</h4>
                    <h4>95,99 no pix e em até 12x no cartão</h4>
                    <h4 class="quant quant${id}">Quantidade: ${qtd}</h4>
                </div>
                </div>`;;

            localStorage.setItem("carrinho", JSON.stringify(carrinho_rec));
            chamar_rem(id);

            document.querySelector(`.prod${id}`).remove();

        } else {
            console.log("já está no carrinho!");
        }
    })
}

const rems = [];
const qtds = [];

function chamar_rem(id) {
    if (!rems.includes(id)) {
        rems.push(id);
        qtds.push(carrinho_rec[id]);
    } else {
        console.log("já tem")
    }

    for (let i = 0; i < rems.length; i++) {
        remove_car(document.querySelector(`.remove${rems[i]}`), rems[i], qtds[i]);
    }
}

function remove_car(botao, id, qtd) {
    console.log(rems)

    botao.addEventListener("click", async () => {

        delete carrinho_rec[id];
        localStorage.setItem("carrinho", JSON.stringify(carrinho_rec));
        console.log(id)

        document.querySelector(`.prod_car${id}`).remove();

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
        console.log("ddddddd", dados)

        console.log(qtd)

        total_container.innerHTML = total_container.innerHTML = (
            (
                (Number(total_container.innerHTML) * 100) -
                (Number(dados[0][5] * qtd))
            ) / 100
        ).toFixed(2);

        const indice = rems.indexOf(id);
        const indice2 = qtds.indexOf(id);

        rems.splice(indice, 1);
        qtds.splice(indice2, 1);

        if (Object.keys(carrinho_rec).length > 0) {
            add_mais_prods();
        } else {
            document.querySelector(".mais_prods").innerHTML = '';
            document.querySelector(".titulo").innerHTML = 'Seu carrinho está vazio';
            document.querySelector(".titulo2").innerHTML = '';
            document.querySelector(".compra_infos").remove();
        }
    })
}

const form = document.querySelector(".form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const cpf = data.get("cpf");

    const resp = await fetch('../Val/pcssa_comp.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            cpf: cpf
        })
    });

    const dados = await resp.json();
    console.log("dad", dados);

    if (dados == 'sem_conta') {
        window.location.href = 'fin_cad.php';
    }else if (dados == 'com_conta') {
        window.location.href = 'fin_log.php';
    }else{
        document.querySelector(".resp_html").innerHTML = dados;
    }
})