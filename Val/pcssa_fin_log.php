<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

extract($_POST);

$error_cpf = false;

if (!isset($_SESSION)) {
    SESSION_START();
}

$_SESSION['CARRINHO'] = $carrinho;


if (isset($cpf) && isset($senha)) {
    if ($cpf == "" || $senha == "") {
        echo json_encode("Preencha os campos");
        exit;
    }
}else{
    echo json_encode("Preencha os campos");
    exit;
}

$cpf = preg_replace(['/\.+/', '/\s+/', '/\-+/'], '', trim($cpf));
if (strlen($cpf) == 11) {

    $consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
    $resultado = banco($server, $user, $password, $db, $consulta);

    if (($resultado->num_rows != 0)) {

        $cad_liberado = true;
        $cont = 10;
        $soma = 0;
        $resto = 0;

        for ($i = 0; $i < 9; $i++) {
            $veri_1 = $cpf[$i] * $cont;
            $cont -= 1;
            $soma += $veri_1;
        }

        $resto = $soma % 11;

        if ($resto < 2) {
            $digito_10 = 0;
        } else {
            $digito_10 = 11 - $resto;
        }

        $cont_2 = 11;
        $soma_2 = 0;
        $resto_2 = 0;

        for ($i = 0; $i < 10; $i++) {
            $veri_2 = $cpf[$i] * $cont_2;
            $cont_2 -= 1;
            $soma_2 += $veri_2;
        }

        $resto_2 = $soma_2 % 11;

        if ($resto_2 < 2) {
            $digito_11 = 0;
        } else {
            $digito_11 = 11 - $resto_2;
        }
        if ($cpf[9] == $digito_10 && $cpf[10] == $digito_11) {
            $error_cpf = false;

        } else {
            echo json_encode("cpf incorreto <br>");
            $error_cpf = true;
        }
    } else {
        $error_cpf = true;
        echo json_encode("CPF não encontrado, cadastre-se");
    }
} else {
    $error_cpf = true;
    echo json_encode("cpf incorreto <br>");
}


if ($error_cpf) {
    exit;
}
if (strlen($senha) >= 8) {
    if (ctype_alnum($senha)) {

        $consulta = "SELECT * FROM usuario WHERE Cpf = '$cpf'";
        $resultado = banco($server, $user, $password, $db, $consulta);
        $linha = $resultado->fetch_assoc();

        $senha_banco = $linha['Senha'];
        $cpf = $linha['Cpf'];


        if (password_verify($senha, $senha_banco)) {
            $_SESSION['CPF'] = $cpf;

            $_SESSION["LOGADO"] = "LOGADO";
            $_SESSION["COMPRA"] = "COMPRA";

            echo json_encode("logado");
            exit;
        } else {
            unset($_SESSION['LOGADO']);
            unset($_SESSION['ID_USU']);

            echo json_encode("Senha incorreta");
            exit;
        }

    } else {
        echo json_encode("senha incorreta <br>");
        exit;
    }

} else {
    echo json_encode("senha de No mínimo 8 dígitos <br>");
    exit;
}



?>