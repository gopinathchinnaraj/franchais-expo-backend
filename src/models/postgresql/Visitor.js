// models/postgresql/Visitor.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Visitor = sequelize.define('Visitor', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        mobile: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        company: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        designation: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        address: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        country: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        state: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        city: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        pin_code: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        registered_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        ip_address: {
            type: DataTypes.STRING(45),
            allowNull: true
        },
        user_agent: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        referrer: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'),
            defaultValue: 'confirmed'
        },
        metadata: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: {}
        }
    }, {
        tableName: 'visitors',
        underscored: true,
        indexes: [
            { fields: ['email'] },
            { fields: ['company'] },
            { fields: ['registered_at'] },
            { fields: ['status'] }
        ]
    });

    Visitor.prototype.isExhibitor = async function () {
        const Exhibitor = sequelize.models.Exhibitor;
        const exhibitor = await Exhibitor.findOne({
            where: { company: this.company }
        });
        return !!exhibitor;
    };

    return Visitor;
};