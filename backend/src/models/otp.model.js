const { DataTypes } = require('sequelize')
const sequalize = require('../config/dbCon')

const Otp = sequalize.define("otp", {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    otp: {
        type: DataTypes.STRING,
        allowNull: false
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false
        
        
    }


})

module.exports = Otp