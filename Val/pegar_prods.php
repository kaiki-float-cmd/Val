<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

extract($_POST);

$dados = json_decode(file_get_contents('php://input'), true);

if (isset($dados)) {
    $id = $dados['id'];
}

if (isset($id)) {
    $id += 1;
    $consulta = "SELECT * FROM produtos WHERE Id = $id";
    $resultado = banco($server, $user, $password, $db, $consulta);

    $produto = $resultado->fetch_all();

    echo json_encode($produto);
} else {
    $consulta = "SELECT * FROM produtos";
    $resultado = banco($server, $user, $password, $db, $consulta);

    $produtos = $resultado->fetch_all();
    $total_produtos = $resultado->num_rows;

    echo json_encode(["prods" => $produtos, "qtd" => $total_produtos]);
}
