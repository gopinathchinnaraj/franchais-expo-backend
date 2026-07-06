// models/postgresql/FloorPlan.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const FloorPlan = sequelize.define('FloorPlan', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: 'Exhibition Floor Plan'
        },
        base_image_url: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        cloudinary_public_id: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        booths: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: []
        },
        image_width: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        image_height: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        reference_points: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: []
        },
        created_by: {
            type: DataTypes.UUID,
            allowNull: true
        },
        updated_by: {
            type: DataTypes.UUID,
            allowNull: true
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        is_master: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }
    }, {
        tableName: 'floor_plans',
        underscored: true
    });

    return FloorPlan;
};