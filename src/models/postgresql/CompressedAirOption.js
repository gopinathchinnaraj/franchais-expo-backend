// models/postgresql/CompressedAirOption.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const CompressedAirOption = sequelize.define('CompressedAirOption', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        cfm_range: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        cost_per_connection: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        power_kw: {
            type: DataTypes.FLOAT,
            allowNull: false,
            defaultValue: 0
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        display_order: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1
        }
    }, {
        tableName: 'compressed_air_options',
        underscored: true,
        indexes: [
            { fields: ['display_order'] },
            { fields: ['is_active'] },
            { fields: ['cfm_range'] }
        ]
    });

    return CompressedAirOption;
};