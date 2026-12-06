<?php

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    exit('Envie o arquivo pelo formulário.');
}

if (!isset($_FILES['arquivo']) || !is_array($_FILES['arquivo'])) {
    exit('Arquivo não recebido.');
}

$arquivo = $_FILES['arquivo'];

if ($arquivo['error'] !== UPLOAD_ERR_OK) {
    exit('Falha no upload. Código: ' . $arquivo['error']);
}

$limite = 2 * 1024 * 1024;

if ($arquivo['size'] <= 0 || $arquivo['size'] > $limite) {
    exit('O arquivo deve ter até 2 MiB.');
}

$tipos = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'application/pdf' => 'pdf'
];

$info = finfo_open(FILEINFO_MIME_TYPE);

if ($info === false) {
    exit('A verificação do arquivo falhou.');
}

$mime = finfo_file($info, $arquivo['tmp_name']);

finfo_close($info);

if ($mime === false || !isset($tipos[$mime])) {
    exit('Formato inválido. Use JPG, PNG ou PDF.');
}

$pasta = __DIR__ . '/perfil_fotos/';

if (!is_dir($pasta)) {
    if (!mkdir($pasta, 0755, true)) {
        exit('Não foi possível criar a pasta uploads.');
    }
}

$nome_novo = bin2hex(random_bytes(16));
$nome_novo .= '.' . $tipos[$mime];

$origem = $arquivo['tmp_name'];
$destino = $pasta . $nome_novo;

if (move_uploaded_file($origem, $destino)) {
    echo 'Upload realizado com sucesso!';
    echo '<p>Arquivo salvo no servidor.</p>';
} else {
    echo 'Erro ao mover o arquivo para a pasta.';
}

?>