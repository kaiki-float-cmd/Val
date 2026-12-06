async function adicionar_cidades() {
    cidade.innerHTML = "<option value=''>Carregando...</option>";

    const resposta = await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estado.value}/municipios`
    );

    const dados = await resposta.json();
    let cidades = "<option value=''>Selecione uma cidade</option>";

    dados.forEach(municipio => {
        cidades += `
            <option value="${municipio.nome}">
                ${municipio.nome}
            </option>
        `;
    });

    cidade.innerHTML = cidades;
}

estado.addEventListener("change", () => {
    adicionar_cidades();
});

cep.addEventListener("blur", async () => {
    if (cep.value == ""){
        return;
    }
    const valorCep = cep.value.replace(/\D/g, "");

    const resposta = await fetch(
        `https://viacep.com.br/ws/${valorCep}/json/`
    );

    const dados = await resposta.json();
    console.log(dados);

    if (dados.erro) {
        resposata_cad.innerHTML = "CEP não encontrado";
        return;
    }

    estado.value = dados.uf;

    await adicionar_cidades();

    cidade.value = dados.localidade;
    bairro.value = dados.bairro;
    rua.value = dados.logradouro;
});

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