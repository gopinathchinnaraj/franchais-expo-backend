// models/postgresql/Brochure.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Brochure = sequelize.define('Brochure', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        exhibitor_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        file_url: {
            type: DataTypes.STRING(500),
            allowNull: false
        },
        public_id: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        file_size: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        downloads: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        }
    }, {
        tableName: 'brochures',
        underscored: true
    });

    return Brochure;
};