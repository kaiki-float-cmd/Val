// carrinho

const carrinho_conta = document.querySelector(".carrinho_container");
let carrinho_obj = {};

setInterval(() => {
    if (carrinho_conta.querySelectorAll('div').length == 0) {
        carrinho_conta.innerHTML = 'Seu carrinho está vazio';
    }
}, 500);

function abrir_carrinho() {
    const btn_car = document.querySelector(".car");
    const btn_fechar = document.querySelector(".fechar");

    const carrinho = document.querySelector(".carrinho");
    const fundo_esc = document.querySelector(".fundo_escuro");

    btn_car.addEventListener("click", () => {
        carrinho.style.display = 'flex';
        fundo_esc.style.display = 'flex';
        document.documentElement.style.overflow = 'hidden';
        setTimeout(() => {
            carrinho.style.transform = 'translate(0)';
            fundo_esc.style.opacity = "0.5";
        }, 200);
    })

    btn_fechar.addEventListener("click", () => {
        carrinho.style.transform = 'translate(150%)';
        fundo_esc.style.opacity = "0";
        setTimeout(() => {
            carrinho.style.display = 'none';
            fundo_esc.style.display = 'none';
            document.documentElement.style.overflow = 'auto';
        }, 300);
    })

    fundo_esc.addEventListener("click", () => {
        carrinho.style.transform = 'translate(150%)';
        fundo_esc.style.opacity = "0";
        setTimeout(() => {
            carrinho.style.display = 'none';
            fundo_esc.style.display = 'none';
            document.documentElement.style.overflow = 'auto';
        }, 300);
    })
}

abrir_carrinho();

const car_cont = document.querySelector(".car_cont");

function add_prods_car_local(carrinho_rec) {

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
        
        car_cont.innerHTML = Number(car_cont.innerHTML) + 1;
        console.log(dados)

        prods_container_html += `<div class="prod_car${id} prod prod_car">
                <div class="remover_caixa"><h4>Remover produto</h4><img class="remove remove${id}" src="assets/geral/icones/mais.svg"></div>
                <div class="prod_img"><img src="${dados[0][6]}"></div>
                <h2 class="titulo">${dados[0][1]}</h2>

                <div class="precos">
                    <h4 class="preco"><strong class="menor">de R$ ${(((Number(dados[0][5]) + (dados[0][5] * 20 / 100)) * qtd) / 100).toFixed(2)} por</strong> <br> R$ ${((Number(dados[0][5]) * qtd) / 100).toFixed(2)}</h4>
                    <h4>95,99 no pix e em até 12x no cartão</h4>
                    <h4 class="quant quant${id}">Quantidade: ${qtd}</h4>
                </div>
                </div>`;

        carrinho_conta.innerHTML = prods_container_html;

        chamar_rem(id);
    });

    carrinho_obj = carrinho_rec;
    console.log("carrinho_obj", carrinho_obj);
}

if (localStorage.getItem("carrinho")) {
    add_prods_car_local(JSON.parse(localStorage.getItem("carrinho")));
}

function comprar(botao, id) {
    botao.addEventListener("click", async () => {

        let qtd = Number(document.querySelector(`.cont_number${id}`).value);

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
        if (!carrinho_obj[id] && qtd < 10) {
            carrinho_obj[id] = qtd;

            car_cont.innerHTML = Number(car_cont.innerHTML) + 1;

            const carrinho = document.querySelector(".carrinho_container");
            if (carrinho.querySelectorAll("div").length == 0) {
                carrinho.innerHTML = '';
            }
            carrinho.innerHTML +=

                `<div class="prod_car${id} prod">
                <div class="remover_caixa"><h4>Remover produto</h4><img class="remove remove${id}" src="assets/geral/icones/mais.svg"></div>
                <div class="prod_img"><img src="${dados[0][6]}"></div>

                <h2 class="titulo">${dados[0][1]}</h2>

                <div class="precos">
                    <h4 class="preco"><strong class="menor">de R$ ${(((Number(dados[0][5]) + (dados[0][5] * 20 / 100)) * qtd) / 100).toFixed(2)} por</strong> <br> R$ ${((Number(dados[0][5]) * qtd) / 100).toFixed(2)}</h4>
                    <h4>95,99 no pix e em até 12x no cartão</h4>
                    <h4 class="quant quant${id}">Quantidade: ${qtd}</h4>
                </div>
                </div>`;

            localStorage.setItem("carrinho", JSON.stringify(carrinho_obj));
            chamar_rem(id);

            console.log(dados);
            console.log(carrinho_obj);
            console.log(qtd);

        } else {
            console.log("já está no carrinho!");
        }
    })
}

function captar_botoes(qtd) {
    for (let i = 0; i < qtd; i++) {
        prod_cont(document.querySelector(`.mais${i}`), document.querySelector(`.cont_number${i}`), 'mais');
        prod_cont(document.querySelector(`.menos${i}`), document.querySelector(`.cont_number${i}`), 'menos');
        comprar(document.querySelector(`.comprar${i}`), i);
    }
}

const rems = [];

function remove_car(botao, id) {
    console.log(botao)
    console.log(rems)
    botao.addEventListener("click", () => {
        delete carrinho_obj[id];
        localStorage.setItem("carrinho", JSON.stringify(carrinho_obj));
        console.log(id)

        document.querySelector(`.prod_car${id}`).remove();

        const indice = rems.indexOf(id);
        rems.splice(indice, 1)

        if (Number(car_cont.innerHTML) > 0) {
            car_cont.innerHTML = Number(car_cont.innerHTML) - 1;
        }
    })
}

function chamar_rem(id) {
    if (!rems.includes(id)) {
        rems.push(id);
    } else {
        console.log("já tem")
    }

    for (let i = 0; i < rems.length; i++) {
        remove_car(document.querySelector(`.remove${rems[i]}`), rems[i]);
    }
}

const btn_fin = document.querySelector(".finl_compra");

btn_fin.addEventListener("click", () => {
    window.location.href = 'pagamento.php';
})
