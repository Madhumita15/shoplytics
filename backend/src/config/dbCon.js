const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ecom_shop", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
