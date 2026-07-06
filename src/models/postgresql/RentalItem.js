// models/postgresql/RentalItem.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const RentalItem = sequelize.define('RentalItem', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        item_key: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        cost_for_3_days: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        category: {
            type: DataTypes.ENUM('AV', 'IT', 'Other'),
            allowNull: false,
            defaultValue: 'Other'
        },
        image_url: {
            type: DataTypes.STRING(500),
            allowNull: true
        },
        cloudinary_public_id: {
            type: DataTypes.STRING(255),
            allowNull: true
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
        tableName: 'rental_items',
        underscored: true
    });

    return RentalItem;
};