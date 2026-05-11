function isNumeroValido(valor) {
    const num = Number(valor);
    return !isNaN(num) && num >= 0 && valor !== "";
}

function isTextoValido(texto) {
    return texto !== undefined && texto.trim().length > 0;
}

module.exports = { isNumeroValido, isTextoValido };