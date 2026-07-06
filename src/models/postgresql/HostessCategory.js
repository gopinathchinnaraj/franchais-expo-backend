// models/postgresql/HostessCategory.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const HostessCategory = sequelize.define('HostessCategory', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        category: {
            type: DataTypes.ENUM('A', 'B'),
            allowNull: false,
            unique: true
        },
        rate_per_day: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        working_hours: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 8
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: 'hostess_categories',
        underscored: true
    });

    return HostessCategory;
};