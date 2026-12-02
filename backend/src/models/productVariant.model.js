const { DataTypes } = require('sequelize')
const sequalize = require('../config/dbCon')


const ProductVariant = sequalize.define('productVariant', {
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    size: {
        type: DataTypes.ENUM("M", "S", "XS", "L", "XL", "XXL"),
        allowNull: false
        
    },
    color: {
        type: DataTypes.STRING(50),
        allowNull: false

    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false
    },

},
{
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ["productId", "color", "size"]
        }
    ]
})

module.exports = ProductVariant