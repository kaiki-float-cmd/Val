const form = document.querySelector(".form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const resp = await fetch('../Val/pcssa_login.php', {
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