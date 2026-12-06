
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
    if (cep.value == "") {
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

const form = document.querySelector(".form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const resp = await fetch('../Val/pcssa_cadastro.php', {
        method: 'POST',
        body: data
    });

    const dados = await resp.json();

    if (dados == 'Cadastrado') {
        window.location.href = 'fin_log.php';
    } else {
        document.querySelector(".resp").innerHTML = dados;
    }

})