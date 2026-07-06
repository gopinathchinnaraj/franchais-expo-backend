// models/postgresql/SecurityDeposit.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const SecurityDeposit = sequelize.define('SecurityDeposit', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        category: {
            type: DataTypes.ENUM('0-36', '37-100', '101+'),
            allowNull: false,
            unique: true
        },
        min_sq_mtr: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        max_sq_mtr: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        amount_inr: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        amount_usd: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        display_order: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'security_deposits',
        underscored: true
    });

    return SecurityDeposit;
};