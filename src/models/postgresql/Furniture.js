// models/postgresql/Furniture.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Furniture = sequelize.define('Furniture', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        code: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        size: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        cost_3_days: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        category: {
            type: DataTypes.STRING(100),
            allowNull: false,
            defaultValue: 'Furniture'
        },
        in_stock: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        image_url: {
            type: DataTypes.STRING(500),
            allowNull: true
        },
        cloudinary_public_id: {
            type: DataTypes.STRING(255),
            allowNull: true
        }
    }, {
        tableName: 'furniture',
        underscored: true,
        indexes: [
            { fields: ['code'] },
            { fields: ['category'] },
            { fields: ['in_stock'] }
        ]
    });

    return Furniture;
};