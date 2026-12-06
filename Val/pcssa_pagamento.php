<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

if (!isset($_SESSION)) {
    session_start();
}

extract($_POST);


$cpf = $_SESSION['CPF'];

$consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
$resultado = banco($server, $user, $password, $db, $consulta);

$linha = $resultado->fetch_assoc();
$id_usu = $linha['Id'];

$consulta = "SELECT * FROM enderecos WHERE  Usu_ID = '$id_usu'";
$resultado = banco($server, $user, $password, $db, $consulta);

$linha = $resultado->fetch_assoc();
$id_ende = $linha['Id'];

$carrinho = json_decode($_SESSION['CARRINHO'], true);

if (isset($ende_id)) {
    if ($ende_id == $id_ende) {

        $consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
        $resultado = banco($server, $user, $password, $db, $consulta);

        $linha = $resultado->fetch_assoc();
        $id_usu = $linha['Id'];

        date_default_timezone_set("America/Sao_Paulo");

        $data = date("Y-m-d H:i:s");

        if (isset($pix) || isset($boleto) || isset($cartao)) {

            if (isset($pix)) {
                $consulta = "INSERT INTO compras (Usuario_id, Data_compra, Valor_total, Metodo_pag) VALUES ('$id_usu', '$data', '1000', 'Pix')";
            } else if (isset($boleto)) {
                $consulta = "INSERT INTO compras (Usuario_id, Data_compra, Valor_total, Metodo_pag) VALUES ('$id_usu', '$data', '1000', 'Boleto')";
            } else if (isset($cartao)) {
                $consulta = "INSERT INTO compras (Usuario_id, Data_compra, Valor_total, Metodo_pag) VALUES ('$id_usu', '$data', '1000', 'Cartão')";
            }

            $resultado = banco($server, $user, $password, $db, $consulta);

            $consulta = "SELECT * FROM compras WHERE  Usuario_id = '$id_usu' && Data_compra = '$data'";
            $resultado = banco($server, $user, $password, $db, $consulta);

            $linha = $resultado->fetch_assoc();
            $compra_id = $linha['Id'];

            foreach ($carrinho as $id => $qtd) {
                $id += 1;

                $consulta = "INSERT INTO itens_compra (Compra_id, Prod_id, Qtd_prod) VALUES ('$compra_id', '$id', '$qtd')";
                $resultado = banco($server, $user, $password, $db, $consulta);
            }

            echo json_encode("Comprado");

        } else {
            echo json_encode("Escolha um método de pagamento");
        }

    } else {
        echo json_encode("Confirme seu endereço");
    }
} else {
    echo json_encode("Confirme seu endereço");
}