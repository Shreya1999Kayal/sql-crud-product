const {Sequelize} = require("sequelize")

const sequelize = new Sequelize("nodejssql", "root", "", {
    host : "localhost",
    dialect : "mysql",
})

module.exports = sequelize