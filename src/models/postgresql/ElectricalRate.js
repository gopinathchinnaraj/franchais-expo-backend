// models/postgresql/ElectricalRate.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const ElectricalRate = sequelize.define('ElectricalRate', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        type: {
            type: DataTypes.ENUM('temporary', 'exhibition', 'both'),
            allowNull: false,
            defaultValue: 'both'
        },
        rate_per_kw: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        effective_from: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        effective_to: {
            type: DataTypes.DATEONLY,
            allowNull: true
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
        tableName: 'electrical_rates',
        underscored: true
    });

    return ElectricalRate;
};