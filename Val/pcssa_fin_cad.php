<?php

include "../Val/banco/cons.php";
require_once "../Val/banco/DLL.php";

extract($_POST);

if (!isset($_SESSION)) {
    SESSION_START();
}

if (
    $nome != ""
    && $cpf != ""
    && $email != ""
    && $cidade != "" &&
    $estado != "" &&
    $cep != "" &&
    $senha != "" &&
    $confirmarsenha != ""
) {
    $nome = preg_replace('/\s+/', ' ', trim($nome));
    if (strpos($nome, " ")) {
        $nome = str_replace(" ", "space", $nome);
        $nome_liberado = true;
    } else {
        $nome_liberado = false;
    }

    /* nome */

    if (!ctype_alpha($nome)) {
        echo json_encode("Nome incompatível, apenas letras");
        $error_nome = true;
    } else if (!$nome_liberado) {
        echo json_encode("Digite o nome completo, ex: José Gabriel da Silva");
        $error_nome = true;
    } else {
        $error_nome = false;
        $nome = str_replace("space", " ", $nome);
        $nome = mb_convert_case($nome, MB_CASE_TITLE, "UTF-8");
        $nome = str_replace(
            [" Da ", " De ", " Do ", " Dos ", " Das ", " E "],
            [" da ", " de ", " do ", " dos ", " das ", " e "],
            $nome
        );
    }


    /* email */

    if (isset($email)) {
        if ($error_nome) {
            exit;
        }
        $email = trim($email);
        if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $consulta = "SELECT * FROM usuario WHERE  Email = '$email'";
            $resultado = banco($server, $user, $password, $db, $consulta);

            if ($resultado->num_rows == 0) {
                $error_email = false;
            } else {
                $error_email = true;
                echo json_encode("já existe outra conta com este email <br>");
            }
        } else {
            $error_email = true;
            echo json_encode("email inválido <br>");
        }
    }
    /* cpf */

    if (isset($cpf)) {
        if ($error_nome || $error_email) {
            exit;
        }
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

                } else {
                    echo json_encode("cpf incorreto <br>");
                    $error_cpf = true;
                }
            } else {
                $error_cpf = true;
                echo json_encode("CPF já cadastrado");
            }
        } else {
            $error_cpf = true;
            echo json_encode("cpf incorreto <br>");
        }
    }

    if (isset($estado)) {
        if ($error_nome || $error_email || $error_email)
            $estado = preg_replace(['/\s/', '/\d/'], '', trim($estado));

        if (strlen($estado) == 2) {
            $error_estado = false;
        } else {
            $error_estado = true;
            echo json_encode("Estado inválido");
            exit;
        }
    }

    if (isset($cidade)) {
        if ($error_nome || $error_email || $error_cpf || $error_estado) {
            exit;
        }

        $cidade = preg_replace('/\s/', ' ', trim($cidade));
        $cidade = preg_replace('/\d/', '', trim($cidade));
        $dados = json_decode(file_get_contents("https://viacep.com.br/ws/$cep/json/"), true);

        if (
            mb_strtoupper(trim($estado), "UTF-8") !== $dados["uf"] ||
            mb_strtolower(trim($cidade), "UTF-8") !== mb_strtolower($dados["localidade"], "UTF-8")
        ) {
            $error_cidade = true;
            echo json_encode("Cidade ou estado incompatíveis com o CEP.");
            exit;
        } else {
            $error_cidade = false;
        }
    }

    if (isset($bairro)) {
        if ($error_nome || $error_email || $error_cpf || $error_estado || $error_cidade) {
            exit;
        }

        $bairro = preg_replace('/\d+/', '', trim($bairro));
        $bairro = preg_replace('/\s+/', ' ', trim($bairro));
        $dados = json_decode(file_get_contents("https://viacep.com.br/ws/$cep/json/"), true);

        if (
            mb_strtolower($bairro, "UTF-8") !== mb_strtolower($dados["bairro"])
        ) {
            $error_bairro = true;
            echo json_encode("Bairro não compatível com o cep");
            exit;
        } else {
            $error_bairro = false;
        }
    }
    if (isset($rua)) {
        if ($error_nome || $error_email || $error_cpf || $error_estado || $error_cidade || $error_bairro) {
            exit;
        }
        $rua = preg_replace('/\s+/', ' ', trim($rua));
        $dados = json_decode(file_get_contents("https://viacep.com.br/ws/$cep/json/"), true);

        if (
            mb_strtolower($rua, "UTF-8") !== mb_strtolower($dados["logradouro"])
        ) {
            $error_rua = true;
            echo json_encode("rua não compatível com o cep");
            exit;
        } else {
            $error_rua = false;
        }
    }

    if (isset($numero)) {
        if ($error_nome || $error_email || $error_cpf || $error_estado || $error_cidade || $error_bairro || $error_rua) {
            exit;
        }
        if (ctype_digit($numero)) {
            $error_numero = false;
        } else {
            $error_numero = true;
            echo json_encode("Digite um número no campo número");
            exit;
        }
    }

    if (isset($cep)) {
        if ($error_nome || $error_email || $error_cpf || $error_estado || $error_cidade || $error_bairro || $error_rua || $error_numero) {
            exit;
        }
        $cep = preg_replace(['/\D/', '/\s/'], '', trim($cep));

        if (strlen($cep) != 8) {
            echo "Cep inválido";
            exit;
        } else {
            $url = "https://viacep.com.br/ws/$cep/json/";
            $resposta = file_get_contents($url);
            $dados = json_decode($resposta, true);

            if (isset($dados["erro"])) {
                $error_cep = true;
                echo json_encode("CEP inexistente.");
                exit;
            }

            $error_cep = false;

        }
    }

    if (isset($senha)) {
        if (strlen($senha) >= 8) {
            if ($senha == $confirmarsenha) {
                if (ctype_alnum($senha)) {
                    $options = [
                        "memory_cost" => 65536, //64 mb de consumo
                        "time_cost" => 3, // numero de vezes que o algoritmo é 'montado' e 'desmontado'
                        "threads" => 4, // numero de núcleos ocupados
                    ];

                    $pass = password_hash($senha, PASSWORD_ARGON2ID, $options);

                    date_default_timezone_set("America/Sao_Paulo");
                    $data_atual = date("Y-m-d H:i:s");

                    $consulta = "INSERT INTO usuario (Nome, Email, Cpf, Senha) VALUES ( '$nome', '$email', '$cpf', '$pass')";
                    banco($server, $user, $password, $db, $consulta);

                    $consulta = "SELECT * FROM usuario WHERE  Cpf = '$cpf'";
                    $resultado = banco($server, $user, $password, $db, $consulta);

                    $linha = $resultado->fetch_assoc();
                    $id_usu = $linha['Id'];

                    if (isset($_SESSION['CARRINHO'])) {

                        $consulta = "INSERT INTO carrinhos (Usuario_id, Criado_em) VALUES ('$id_usu', '$data_atual')";
                        $resultado = banco($server, $user, $password, $db, $consulta);

                        $consulta = "SELECT Id FROM carrinhos WHERE Usuario_id = '$id_usu'";
                        $resultado = banco($server, $user, $password, $db, $consulta);
                        $linha = $resultado->fetch_assoc();
                        $carrinho_id = $linha['Id'];

                        $carrinho = $_SESSION['CARRINHO'];

                        foreach ($carrinho as $prod_id => $qtd) {
                            $consulta = "INSERT INTO carrinho_itens (Carrinho_id, Produto_id, Quantidade) VALUES ('$carrinho_id', '$prod_id', '$qtd')";
                            $resultado = banco($server, $user, $password, $db, $consulta);
                        }

                    }


                    echo json_encode("Cadastrado");
                    exit;
                } else {
                    echo json_encode("senha incorreta <br>");
                    exit;
                }
            } else {
                echo json_encode("senha s diferentes <br>");
                exit;
            }


        } else {
            echo json_encode("senha de No mínimo 8 dígitos <br>");
            exit;
        }
    }
} else {
    echo json_encode("Preencha os campos");
    exit;
}

