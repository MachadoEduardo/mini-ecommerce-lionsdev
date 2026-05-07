let catalogo = [];

function cadastrarProduto(id, nome, preco){
    catalogo.push({id, nome, preco})

    return true;
}

function listarProdutos(){
    
}

function buscarProdutoPorId(id){

}

modules.export = {cadastrarProduto, listarProdutos, buscarProdutoPorId};