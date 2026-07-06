// models/postgresql/Media.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Media = sequelize.define('Media', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        filename: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        original_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        mime_type: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        size: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        path: {
            type: DataTypes.STRING(500),
            allowNull: false
        },
        url: {
            type: DataTypes.STRING(500),
            allowNull: false
        },
        type: {
            type: DataTypes.ENUM('image', 'video', 'document', 'audio', 'other'),
            allowNull: false
        },
        dimensions: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        duration: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        uploaded_by: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        tags: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            defaultValue: []
        },
        metadata: {
            type: DataTypes.JSONB,
            defaultValue: {}
        }
    }, {
        tableName: 'media',
        underscored: true,
        indexes: [
            { fields: ['filename'] },
            { fields: ['type'] },
            { fields: ['user_id'] }
        ]
    });

    return Media;
};