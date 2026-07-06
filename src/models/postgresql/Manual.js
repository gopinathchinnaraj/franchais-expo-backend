// models/postgresql/Manual.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Manual = sequelize.define('Manual', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        category: {
            type: DataTypes.STRING(100),
            allowNull: false,
            defaultValue: 'General'
        },
        version: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: '1.0'
        },
        file_path: {
            type: DataTypes.STRING(500),
            allowNull: false
        },
        file_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        file_size: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        mime_type: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        last_updated: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updated_by: {
            type: DataTypes.STRING(100),
            allowNull: true,
            defaultValue: 'Admin'
        },
        downloads: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        status: {
            type: DataTypes.ENUM('published', 'draft'),
            defaultValue: 'draft'
        },
        metadata: {
            type: DataTypes.JSONB,
            defaultValue: {}
        }
    }, {
        tableName: 'manuals',
        underscored: true,
        indexes: [
            { fields: ['category'] },
            { fields: ['status'] },
            { fields: ['title'] }
        ]
    });

    return Manual;
};