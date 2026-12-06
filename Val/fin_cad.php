<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <title>VAL - Solicitar Acesso</title>
</head>

<body>
    <header id="cabecalho">
        <div class="barra_rol"></div>
        <div class="cabecalho_container">
            <div class="logo_caixa">
                <a href="compra.php"><img src="assets/geral/icones/seta2.svg" class="seta_voltar"></a>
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
            <h2 class="titulo">Preencha suas informações para continuar</h2>
            <p class="desc">Identificamos que você ainda não possui uma conta. Cadastre-se para continuar.</p>
            <form id="cadform" method="post" action="pcssa_cadastro.php" class="form">

                <div id="resp" class="resp">

                </div>

                <div class="parte_1">
                    <input type="text" name="nome" id="nome" placeholder="Nome Completo">
                    <input type="email" name="email" id="email" placeholder="E-mail Corporativo">
                    <input type="text" name="cpf" id="cpf" placeholder="CPF">

                    <select id="estado" name="estado">
                        <option value="">Selecione um estado</option>
                        <option value="AC">Acre</option>
                        <option value="AL">Alagoas</option>
                        <option value="AP">Amapá</option>
                        <option value="AM">Amazonas</option>
                        <option value="BA">Bahia</option>
                        <option value="CE">Ceará</option>
                        <option value="DF">Distrito Federal</option>
                        <option value="ES">Espírito Santo</option>
                        <option value="GO">Goiás</option>
                        <option value="MA">Maranhão</option>
                        <option value="MT">Mato Grosso</option>
                        <option value="MS">Mato Grosso do Sul</option>
                        <option value="MG">Minas Gerais</option>
                        <option value="PA">Pará</option>
                        <option value="PB">Paraíba</option>
                        <option value="PR">Paraná</option>
                        <option value="PE">Pernambuco</option>
                        <option value="PI">Piauí</option>
                        <option value="RJ">Rio de Janeiro</option>
                        <option value="RN">Rio Grande do Norte</option>
                        <option value="RS">Rio Grande do Sul</option>
                        <option value="RO">Rondônia</option>
                        <option value="RR">Roraima</option>
                        <option value="SC">Santa Catarina</option>
                        <option value="SP">São Paulo</option>
                        <option value="SE">Sergipe</option>
                        <option value="TO">Tocantins</option>
                    </select>
                    <div class="ende_container">
                        <select id="cidade" name="cidade">
                            <option value="">Selecione uma cidade</option>
                        </select>

                        <input type="text" name="cep" id="cep" placeholder="CEP">
                    </div>
                    <input type="text" name="bairro" id="bairro" placeholder="Bairro">
                </div>
                <div class="parte_2">
                    <input type="text" name="rua" id="rua" placeholder="Rua/Logradouro">
                    <input type="text" name="numero" id="numero" placeholder="Número">

                    <div class="pass_container">
                        <input type="password" name="senha" id="senha" placeholder="Definir Senha de Acesso">
                        <input type="password" name="confirmarsenha" id="confirmarsenha" placeholder="Confirmar Senha">
                    </div>
                    <input type="submit" class="btn" name="cad" value="Cadastrar">

                    <input type="hidden" class="carrinho_escondido" name="carrinho_escondido">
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

    <footer id="rodape">
        <div class="newe">
            <div class="text">
                <img src="assets/geral/icones/email.svg" alt="">
                <div class="text_container">
                    <h2>Cadstre-se em nossa newslatter</h2>
                    <p>Receba novidados sobre nossos produtos</p>
                </div>
            </div>
            <input type="text" class="nome" placeholder="Digite seu nome">
            <input type="text" class="email" placeholder="Digite seu email">
            <input type="submit" value="Cadastrar" class="cad">
        </div>
        <div class="rodape_container">
            <div class="links">
                <a href="" class="link link1">Home</a>
                <a href="" class="link link2">Sobre a Val</a>
                <a href="" class="link link3">Conheça a loja</a>
                <a href="" class="link link4">Nossos diferenciais</a>
                <a href="" class="link link5">Entre em contato</a>
                <a href="" class="link link6">Política de privacidade</a>
                <a href="" class="link link7">Lorem, ipsum dolor.</a>
                <a href="" class="link link8">Lorem, ipsum.</a>
            </div>
        </div>
    </footer>


    <script>
        const input_carrinho = document.querySelector(".carrinho_escondido");
        input_carrinho.value = localStorage.getItem("carrinho");

    </script>

    <script src="script/fin_cad.js"></script>
    <script src="script/fin_cad_cadastro.js"></script>
</body>

</html>