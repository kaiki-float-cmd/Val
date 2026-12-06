<?php

if (!isset($_SESSION)) {
    session_start();
}

extract($_POST);

if (isset($compra)) {
    unset($_SESSION['COMPRA']);
    header("Location: ../Val/loja_log.php");
} else {
    unset($_SESSION['LOGADO']);
    header("Location: ../Val/index.php");
}