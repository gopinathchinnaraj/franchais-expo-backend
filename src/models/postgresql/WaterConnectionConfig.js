// models/postgresql/WaterConnectionConfig.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const WaterConnectionConfig = sequelize.define('WaterConnectionConfig', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        cost_per_connection: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 15000
        }
    }, {
        tableName: 'water_connection_configs',
        underscored: true
    });

    return WaterConnectionConfig;
};