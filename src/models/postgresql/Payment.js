// models/postgresql/Payment.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Payment = sequelize.define('Payment', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        invoice_number: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        invoice_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        exhibitor_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
            defaultValue: 'pending'
        },
        method: {
            type: DataTypes.ENUM('credit_card', 'bank_transfer', 'check', 'cash', 'online'),
            allowNull: false
        },
        transaction_id: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        due_date: {
            type: DataTypes.DATE,
            allowNull: true
        },
        processed_by: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        metadata: {
            type: DataTypes.JSONB,
            defaultValue: {}
        },
        source: {
            type: DataTypes.STRING(50),
            defaultValue: 'exhibition'
        }
    }, {
        tableName: 'payments',
        underscored: true,
        indexes: [
            { fields: ['invoice_number'] },
            { fields: ['status'] },
            { fields: ['method'] },
            { fields: ['date'] },
            { fields: ['exhibitor_id'] }
        ]
    });

    return Payment;
};