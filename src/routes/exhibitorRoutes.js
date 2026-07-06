// src/routes/exhibitorRoutes.js
const express = require('express');
const router = express.Router();
const models = require('../models');
const { v4: uuidv4 } = require('uuid');

// Get all exhibitors
router.get('/', async (req, res) => {
    try {
        const Exhibitor = models.getModel('Exhibitor');
        const exhibitors = await Exhibitor.findAll({
            order: [['created_at', 'DESC']]
        });
        res.json({
            success: true,
            data: exhibitors
        });
    } catch (error) {
        console.error('Error fetching exhibitors:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get single exhibitor
router.get('/:id', async (req, res) => {
    try {
        const Exhibitor = models.getModel('Exhibitor');
        const exhibitor = await Exhibitor.findByPk(req.params.id);

        if (!exhibitor) {
            return res.status(404).json({
                success: false,
                message: 'Exhibitor not found'
            });
        }

        res.json({
            success: true,
            data: exhibitor
        });
    } catch (error) {
        console.error('Error fetching exhibitor:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Create exhibitor
router.post('/', async (req, res) => {
    try {
        const Exhibitor = models.getModel('Exhibitor');
        const { name, email, company, password, phone, sector } = req.body;

        // Validate required fields
        if (!name || !email || !company || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, company, and password are required'
            });
        }

        // Check if exhibitor already exists
        const existing = await Exhibitor.findOne({
            where: { email }
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: 'Exhibitor with this email already exists'
            });
        }

        // Create exhibitor
        const exhibitor = await Exhibitor.create({
            id: uuidv4(),
            name,
            email,
            company,
            password,
            phone,
            sector,
            status: 'pending',
            registration_date: new Date(),
            metadata: {
                createdBy: 'admin',
                createdAt: new Date().toISOString()
            }
        });

        // Remove password from response
        const { password: _, ...exhibitorData } = exhibitor.toJSON();

        res.status(201).json({
            success: true,
            message: 'Exhibitor created successfully',
            data: exhibitorData
        });
    } catch (error) {
        console.error('Error creating exhibitor:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update exhibitor
router.put('/:id', async (req, res) => {
    try {
        const Exhibitor = models.getModel('Exhibitor');
        const exhibitor = await Exhibitor.findByPk(req.params.id);

        if (!exhibitor) {
            return res.status(404).json({
                success: false,
                message: 'Exhibitor not found'
            });
        }

        await exhibitor.update(req.body);

        res.json({
            success: true,
            message: 'Exhibitor updated successfully',
            data: exhibitor
        });
    } catch (error) {
        console.error('Error updating exhibitor:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete exhibitor
router.delete('/:id', async (req, res) => {
    try {
        const Exhibitor = models.getModel('Exhibitor');
        const exhibitor = await Exhibitor.findByPk(req.params.id);

        if (!exhibitor) {
            return res.status(404).json({
                success: false,
                message: 'Exhibitor not found'
            });
        }

        await exhibitor.destroy();

        res.json({
            success: true,
            message: 'Exhibitor deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting exhibitor:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;