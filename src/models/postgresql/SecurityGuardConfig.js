// models/postgresql/SecurityGuardConfig.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const SecurityGuardConfig = sequelize.define('SecurityGuardConfig', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        rate_per_guard_per_day: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        }
    }, {
        tableName: 'security_guard_configs',
        underscored: true
    });

    return SecurityGuardConfig;
};