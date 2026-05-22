
/** -----------------------------------Singleton------------------------------------------- */


const DatabaseConnection = require("./singleton/DatabaseConnection")

const conexao1 = DatabaseConnection.getInstance()
const conexao2 = DatabaseConnection.getInstance()

console.log(conexao1 === conexao2)


/** -----------------------------------Factory------------------------------------------- */


const Pagamento = require("./factory/Pagamento")

const pagamento = Pagamento.criarPagamento("pix")

pagamento.processar(300)


/** -----------------------------------Duilder------------------------------------------- */


const PedidoBuilder = require("./builder/PedidoBuilder")

const pedido = new PedidoBuilder()

  .adicionarItem("Notebook")
  .adicionarItem("Mouse")
  .setEndereco("Rua XPTO")
  .setPagamento("PIX")
  .build()

console.log(pedido)