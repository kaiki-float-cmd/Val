async function add_prods(qtd) {
    const resp = await fetch("../Val/pegar_prods.php");
    const dados = await resp.json();
    console.log(dados)
    let html = '';

    for (let i = 0; i < dados["qtd"]; i++) {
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
    };

    document.querySelector(".produtos_container").innerHTML = html;
    captar_botoes(dados["qtd"]);
}

add_prods(3);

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
    }else{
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
