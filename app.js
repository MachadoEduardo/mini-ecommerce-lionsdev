const prompt = require('prompt-sync')();
const validador = require('./validacoes');
const produtos = require('./produtos');
const carrinho = require('./carrinho');

let decisaoUsuario;

decisaoUsuario = validador.isNumeroValido(Number(prompt("Qual operação você deseja realizar? R: ")))

switch(decisaoUsuario){
    case 1:
        break;
    case 2:
        break;
    case 3:
        break;
    case 4:
        break;
    default:
        console.log("Nenhuma operação selecionada, saindo...");
        break;
}
