<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

$dados = json_decode(file_get_contents("php://input"), true);

$cpf = $dados["cpf"];

if (!isset($_SESSION)) {
    session_start();
}

if ($cpf == $_SESSION['CPF']) {
    $consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
    $resultado = banco($server, $user, $password, $db, $consulta);

    $linha = $resultado->fetch_assoc();
    $usu_id = $linha['Id'];

    $consulta = "SELECT * FROM enderecos WHERE  Usu_ID = '$usu_id'";
    $resultado = banco($server, $user, $password, $db, $consulta);
    $linha = $resultado->fetch_assoc();

    if ($resultado->num_rows > 0) {
        echo json_encode(['infos' => $linha, 'qtd' => $resultado->num_rows > 0]);
    } else {
        echo json_encode("Usuário sem endereço");
    }
}