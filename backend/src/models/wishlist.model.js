const { DataTypes } = require('sequelize')
const sequelize = require('../config/dbCon')

const wishlist = sequelize.define('wishlist', {
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

},
{
    indexes: [
        {
            unique: true,
            fields: ["productId", "userId"]
        }
    ]
},
{
    timestamps: true
},
)

module.exports = wishlist