// models/postgresql/Exhibitor.js
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize) => {
    const Exhibitor = sequelize.define('Exhibitor', {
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
            unique: true,
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        company: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        reset_password_token: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        reset_password_expires: {
            type: DataTypes.DATE,
            allowNull: true
        },
        phone: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        address: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        website: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        sector: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        booth_number: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        stall_details: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: {}
        },
        status: {
            type: DataTypes.ENUM('pending', 'active', 'inactive', 'approved', 'rejected'),
            defaultValue: 'pending'
        },
        registration_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        last_login: {
            type: DataTypes.DATE,
            allowNull: true
        },
        metadata: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: {}
        }
    }, {
        tableName: 'exhibitors',
        underscored: true,
        hooks: {
            beforeCreate: async (exhibitor) => {
                if (exhibitor.password && !exhibitor.password.startsWith('$2')) {
                    exhibitor.password = await bcrypt.hash(exhibitor.password, 10);
                }
            },
            beforeUpdate: async (exhibitor) => {
                if (exhibitor.changed('password') &&
                    exhibitor.password &&
                    !exhibitor.password.startsWith('$2')) {
                    exhibitor.password = await bcrypt.hash(exhibitor.password, 10);
                }
            }
        }
    });

    Exhibitor.prototype.comparePassword = async function (candidatePassword) {
        return bcrypt.compare(candidatePassword, this.password);
    };

    return Exhibitor;
};