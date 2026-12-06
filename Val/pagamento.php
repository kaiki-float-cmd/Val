<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

if (!isset($_SESSION)) {
    session_start();
}

$cpf = $_SESSION['CPF'];

$consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
$resultado = banco($server, $user, $password, $db, $consulta);

$linha = $resultado->fetch_assoc();
$nome = $linha['Nome'];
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
                        <p>Ir para loja</p>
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

    <div class="container">
        <div class="form_box">
            <h2 class="titulo">Quase lá! </h2>
            <p class="desc">Confirme alguns dados</p>
            <form class="form" method="post" action="pcssa_pagamento.php">
                <div id="resp" class="resp">
                </div>
                <label class="etique">
                    CPF
                    <h4 class="valor cpf_valor"><?php echo $cpf; ?></h4>
                </label>
                <label class="etique">
                    Nome
                    <h4 class="valor cpf_valor"><?php echo $nome; ?></h4>
                </label>

                
                <div class="ende_modal">
                    <button class="btn_ende">
                        <p>Escolha um endereço</p>
                        <img class="seta_ende" src="assets/geral/icones/seta2.svg">
                    </button>

                    <div class="endereco">
                        <h4>Endereços cadastrados</h4>
                    </div>
                    <div class="valores"></div>

                    <div class="met_pag">
                        <label>Pix<input type="radio" name="pix"></label>
                        <label>Cartão<input type="radio" name="cartao"></label>
                        <label>Boleto<input type="radio" name="boleto"></label>
                    </div>

                    <input type="hidden" class="ende_id" name="ende_id">

                    <button type="submit" class="btn_comprar btn">
                        Comprar
                    </button>

                </div>
                <div class="cad_end">
                    <input type="text" name="estado" id="estado" placeholder="Digite seu estado">
                    <input type="text" name="cidade" id="cidade" placeholder="Digite sua cidade">
                    <input type="text" name="bairro" id="bairro" placeholder="Digite o bairro">
                    <input type="text" name="rua" id="rua" placeholder="Digite a rua/logradouro">
                    <input type="text" name="rua" id="rua" placeholder="Digite o seu CEP">
                    <input type="submit" class="btn" name="btn_logar" value="Entrar">
                </div>
            </form>
        </div>

        <div class="produtos">
            <h2 class="titulo">Produtos a comprar</h2>
            <div class="produtos_container_car">

            </div>
            <div class="compra_infos">
                <div class="infos">
                    <h3>
                        <p>Subtotal: R$</p>
                        <p class="total"></p>
                    </h3>
                    <h3>Frete: R$ 0,00</h3>
                    <h3>Total: R$ 0,00</h3>
                </div>
            </div>
        </div>
    </div>
    <script src="script/pagamento.js"></script>
</body>

</html>