const Pix = require("./Pix")
const Boleto = require("./Boleto")
const Cartao = require("./Cartao")

class Pagamento {

  static criarPagamento(tipo) {

    switch(tipo) {

      case "pix":
        return new Pix()

      case "boleto":
        return new Boleto()

      case "cartao":
        return new Cartao()

      default:
        throw new Error("Tipo de pagamento inválido")
    }
  }
}

module.exports = Pagamento