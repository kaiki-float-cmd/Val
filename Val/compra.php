<?php

?>

<!DOCTYPE html>
<html lang="pt_BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <title>Document</title>
</head>

<body>
    <header id="cabecalho">
        <div class="barra_rol"></div>
        <div class="cabecalho_container">
            <div class="logo_caixa">
                <a href="index.php"><img src="assets/geral/icones/seta2.svg" class="seta_voltar"></a>
                <img src="assets/geral/logos/logo_preta.svg" alt="Logo" class="logo">
            </div>
            <button class="login">
                <p>Entrar</p>
                <div class="circulo">
                    <img src="assets/geral/icones/login.svg" alt="Botão de Login">
                </div>
            </button>
        </div>
    </header>
    <div class="compra_container">
        <div class="produtos">
            <h2 class="titulo">Meu carrinho</h2>

            <div class="produtos_container_car"></div>

        </div>
        <div class="compra_infos">
            <div class="form_caixa">
                <h2 class="titulo">Já é quase seu! informe-nos alguns dados para proceguir com a compra</h2>
                <h4 class="resp_html"></h4>
                <form action="pcssa_comp.php" method="post" class="form">
                    <input type="text" class="cpf" name="cpf" placeholder="Digite seu CPF">
                    <input type="submit" value="Próximo">
                </form>
            </div>
            <div class="infos">
                <h2>Resumo do pedido</h2>
                <h3><p>Subtotal: R$</p> <p class="total"></p></h3>
                <h3>Frete: R$ 0,00</h3>
                <h3>Total: R$ 0,00</h3>
            </div>
        </div>
        <h2 class="titulo2">Você também pode gostar</h2>
        <div class="mais_prods">

        </div>
    </div>

    <footer id="rodape">
        <div class="newe">
            <div class="text">
                <img src="assets/geral/icones/email.svg" alt="">
                <div class="text_container">
                    <h2>Cadstre-se em nossa newslatter</h2>
                    <p>Receba novidados sobre nossos produtos</p>
                </div>
            </div>
            <input type="text" class="nome" placeholder="Digite seu nome">
            <input type="text" class="email" placeholder="Digite seu email">
            <input type="submit" value="Cadastrar" class="cad">
        </div>
        <div class="rodape_container">
            <div class="links">
                <a href="" class="link link1">Home</a>
                <a href="" class="link link2">Sobre a Val</a>
                <a href="" class="link link3">Conheça a loja</a>
                <a href="" class="link link4">Nossos diferenciais</a>
                <a href="" class="link link5">Entre em contato</a>
                <a href="" class="link link6">Política de privacidade</a>
                <a href="" class="link link7">Lorem, ipsum dolor.</a>
                <a href="" class="link link8">Lorem, ipsum.</a>
            </div>
        </div>
    </footer>

    <script src="script/compra.js"></script>

</body>

</html>