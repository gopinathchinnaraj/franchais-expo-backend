// models/postgresql/Invoice.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Invoice = sequelize.define('Invoice', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        invoice_number: {
            type: DataTypes.STRING(50),
            unique: true,
            allowNull: false
        },
        exhibitor_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        company: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('draft', 'pending', 'paid', 'overdue', 'cancelled'),
            defaultValue: 'draft'
        },
        due_date: {
            type: DataTypes.DATE,
            allowNull: false
        },
        issue_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        paid_date: {
            type: DataTypes.DATE,
            allowNull: true
        },
        items: {
            type: DataTypes.JSONB,
            allowNull: true,
            defaultValue: []
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        terms: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'invoices',
        underscored: true,
        indexes: [
            { fields: ['invoice_number'] },
            { fields: ['status'] },
            { fields: ['due_date'] },
            { fields: ['exhibitor_id'] }
        ]
    });

    return Invoice;
};