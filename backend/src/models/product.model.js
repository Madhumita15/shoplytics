const { DataTypes } = require('sequelize')
const sequelize = require('../config/dbCon')


const Product = sequelize.define("product", {
    title: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false

    },
    category: {
        type: DataTypes.INTEGER,
        allowNull: false

    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false

    },
    product_image: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: []
    },
    product_public_id: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: []
    },
    
    
    status: {
        type: DataTypes.ENUM("active", "inActive"),
        defaultValue: "active"
    },

    approvalStatus: {
        type: DataTypes.ENUM("pending", "approved", "rejected"),
        defaultValue: "pending"
    },
    average_ratings: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0.0
    },
    totalReviews: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
},
{
    timestamps: true
})


module.exports = Product