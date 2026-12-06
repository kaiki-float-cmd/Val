<?php

if (!isset($_SESSION)) {
    session_start();
}

$dados = json_decode(file_get_contents("php://input"), true);

$cpf = $dados["cpf"];

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

if (isset($cpf)) {

    $cpf = preg_replace(['/\.+/', '/\s+/', '/\-+/'], '', trim($cpf));
    if (strlen($cpf) == 11) {

        $consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
        $resultado = banco($server, $user, $password, $db, $consulta);

        if (($resultado->num_rows == 0)) {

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
                echo json_encode("sem_conta");

            } else {
                echo json_encode("CPF incorreto");
                $error_cpf = true;
            }
        } else {
            $error_cpf = true;
            echo json_encode("com_conta");
            $_SESSION['CPF'] = $cpf;
        }
    } else {
        $error_cpf = true;
        echo json_encode("CPF incorreto");
    }
}