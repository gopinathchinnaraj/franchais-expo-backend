// models/postgresql/Article.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Article = sequelize.define('Article', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING(255),
            unique: true,
            allowNull: false
        },
        excerpt: {
            type: DataTypes.TEXT
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        category: {
            type: DataTypes.STRING(100)
        },
        status: {
            type: DataTypes.ENUM('published', 'draft'),
            defaultValue: 'draft'
        },
        author: {
            type: DataTypes.STRING(100)
        },
        views: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        image: {
            type: DataTypes.STRING(500)
        },
        metadata: {
            type: DataTypes.JSONB,
            defaultValue: {}
        }
    }, {
        tableName: 'articles',
        underscored: true,
        indexes: [
            { fields: ['slug'] },
            { fields: ['category'] },
            { fields: ['status'] }
        ]
    });

    return Article;
};