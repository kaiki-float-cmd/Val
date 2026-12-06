const carrinho_rec = JSON.parse(localStorage.getItem("carrinho"));
document.querySelector(".carrinho").value = localStorage.getItem("carrinho");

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

const form = document.querySelector(".form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const resp = await fetch('../Val/pcssa_fin_log.php', {
        method: 'POST',
        body: data
    });

    const dados = await resp.json();

    if (dados == "logado") {
        window.location.href = 'loja_log.php';
    }else{
        document.querySelector(".resp").innerHTML = dados;
    }
})