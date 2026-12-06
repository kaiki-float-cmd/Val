<?php

if (!isset($_SESSION)) {
    session_start();
}

?>


<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <link rel="stylesheet" href="styles/login.css">
    <title>VAL - Entrar no Sistema</title>
</head>

<body>
    <header id="cabecalho">
        <div class="barra_rol"></div>
        <div class="cabecalho_container">
            <div class="logo_caixa">
                <a href="index.php"><img src="assets/geral/icones/seta2.svg" class="seta_voltar"></a>
                <img src="assets/geral/logos/logo_preta.svg" alt="Logo" class="logo">
            </div>
            <button class="cadastro">
                <p>Cadastre-se</p>
                <div class="circulo">
                    <img src="assets/geral/icones/cadastro.svg" alt="Botão de cadastro">
                </div>
            </button>
        </div>
    </header>

    <div class="container">
        <div class="form_box">
            <h2 class="titulo">Login</h2>
            <form class="form form_log" method="post" action="pcssa_fin_log.php">
                <div id="resp" class="resp">
                </div>
                <input type="text" name="cpf" id="cpf" placeholder="CPF">
                <input type="password" name="senha" id="senha" placeholder="Definir Senha de Acesso">
                <input type="submit" class="btn" name="btn_logar" value="Entrar" class="btn">
            </form>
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

    <script src="script/login.js"></script>
</body>

</html>