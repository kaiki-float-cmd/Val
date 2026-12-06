<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

if (!isset($_SESSION)) {
    session_start();
}

$cpf = $_SESSION['CPF'];


date_default_timezone_set("America/Sao_Paulo");

$data = date("Y-m-d");
$hora = date("H:i");

?>


<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <title>VAL - Entrar no Sistema</title>
</head>

<body>
    <header id="cabecalho">
        <div class="barra_rol"></div>
        <div class="cabecalho_container">
            <div class="logo_caixa">
                <form action="sair.php" method="POST" class="form_sair">
                    <input type="hidden" name="compra">
                    <button type="submit" class="sair_btn">
                        <p>Sair</p>
                        <img src="assets/geral/icones/seta2.svg">
                    </button>
                </form>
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

    <div class="container container_apvd">
        <div class="form_box">
            <h2 class="titulo">Compra aprovada com sucesso! </h2>
            <p class="desc">Sua compra foi confirmada em nosso sistema</p>
            <div class="produtos">
                <h2 class="titulo">Produtos comprados</h2>
                <div class="produtos_container_car">

                </div>
                <div class="compra_infos">
                    <div class="infos">
                        <h3>
                            <p>Total: R$</p>
                            <p class="total"></p>
                        </h3>
                    </div>
                    <div class="infos">
                        <h3>
                            <p>Comprado em: <?php echo $data; ?></p>
                            <p class="total"></p>
                        </h3>
                        <h3>horario da compra: <?php echo $hora; ?></h3>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script src="script/compra_apvd.js"></script>
</body>

</html>