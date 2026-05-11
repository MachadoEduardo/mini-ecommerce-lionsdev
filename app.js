const prompt = require('prompt-sync')(); 
const { isNumeroValido, isTextoValido } = require('./validacoes');
const { cadastrarProduto, listarProdutos, buscarProdutoPorId } = require('./produtos');
const { adicionarItem, exibirResumo } = require('./carrinho');

let opcao;

while (opcao !== '0') { 
    console.log("\n--- MINI E-COMMERCE ---");
    console.log("[1] Cadastrar Produto");
    console.log("[2] Ver Catálogo");
    console.log("[3] Adicionar ao Carrinho");
    console.log("[4] Ver Resumo da Compra");
    console.log("[0] Sair");
    opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
        case '1':
            let id = prompt("ID do produto: ");
            let nome = prompt("Nome do produto: ");
            let preco = prompt("Preço do produto: ");

            if (isTextoValido(id) && isTextoValido(nome) && isNumeroValido(preco)) {
                cadastrarProduto(id, nome, preco);
                console.log("Produto cadastrado!");
            } else {
                console.log("Dados inválidos! Tente novamente.");
            }
            break;

        case '2':
            listarProdutos();
            break;

        case '3':
            let idBusca = prompt("Digite o ID do produto que deseja: ");
            let produto = buscarProdutoPorId(idBusca);

            if (produto) {
                let qtd = prompt("Quantidade: ");
                let desc = prompt("Desconto (%): ");

                if (isNumeroValido(qtd) && isNumeroValido(desc)) {
                    adicionarItem(produto, Number(qtd), Number(desc));
                    console.log("Item adicionado ao carrinho!");
                } else {
                    console.log("Quantidade ou desconto inválidos.");
                }
            } else {
                console.log("Produto não encontrado!");
            }
            break;

        case '4':
            exibirResumo();
            break;

        case '0':
            console.log("Saindo...");
            break;

        default:
            console.log("Opção inválida!");
    }
}