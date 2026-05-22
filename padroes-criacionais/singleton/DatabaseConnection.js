class DatabaseConnection {

  static instance = null

  constructor() {

    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance
    }

    console.log("Conexão com banco criada!")

    DatabaseConnection.instance = this
  }

  static getInstance() {

    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection()
    }

    return DatabaseConnection.instance
  }
}

module.exports = DatabaseConnection