const { DataTypes } = require('sequelize')
const sequelize = require('../config/dbCon')
const bcryptjs = require('bcryptjs')


const User = sequelize.define('user', {
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            isEmail: true,
            notEmpty: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    profile_image: {
        type: DataTypes.STRING(500),
        allowNull: true
        
    },
    profile_public_id: {
        type: DataTypes.STRING(255),
        allowNull: true
        
    },
    refreshToken: {
        type: DataTypes.TEXT,
        defaultValue: null
    },
    role: {
        type: DataTypes.ENUM("customer", "admin", "vendor"),
        defaultValue: "customer"
    },
    shopName: {
        type: DataTypes.STRING(100),
        allowNull: true

    },
    shopAddress: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    vendorStatus: {
        type: DataTypes.ENUM("pending", "approved", "rejected"),
        allowNull: true

    },
    isEmailVerifed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }

},
{
    timestamps: true,
    hooks: {
        beforeCreate: async(user)=>{
            if(user.password){
                user.password = await bcryptjs.hash(user.password, 10)
                console.log(user.password)
            }

        },
        beforeUpdate: async(user)=>{
            if(user.changed("password")){
                user.password = await bcryptjs.hash(user.password, 10)
                console.log(user.password)
            }

        }
    }
})

User.prototype.comparePassword = async function (password){
    return bcryptjs.compare(password, this.password)

}

module.exports = User