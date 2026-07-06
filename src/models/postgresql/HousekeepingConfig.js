// models/postgresql/HousekeepingConfig.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const HousekeepingConfig = sequelize.define('HousekeepingConfig', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        rate_per_staff_per_day: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 2000,
            validate: {
                min: 0
            }
        },
        shift_hours: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 10,
            validate: {
                min: 1,
                max: 24
            }
        }
    }, {
        tableName: 'housekeeping_configs',
        underscored: true
    });

    return HousekeepingConfig;
};