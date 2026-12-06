<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <title>Upload de arquivo</title>
    <link rel="stylesheet" href="styles/style.css">
</head>

<body>
    <div class="container_perfil">
        <div class="perfil_foto">
            <img src="assets/geral/icones/cadastro.svg">
        </div>
        <h4>Trocar foto de perfil</h4>
        <form action="env_ft_prfl.php" method="POST" enctype="multipart/form-data" class="form_perfil">
            <label for="arquivo">Escolha um arquivo:</label>

            <input type="file" id="arquivo" name="arquivo" accept=".jpg,.jpeg,.png,.pdf" required>

            <input type="submit" value="Mudar foto">
        </form>
    </div>
</body>

</html>