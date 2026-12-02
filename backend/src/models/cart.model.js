const { DataTypes } = require('sequelize')
const sequelize = require('../config/dbCon')


const cart = sequelize.define('cart', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    timestamps: true
})

module.exports = cart