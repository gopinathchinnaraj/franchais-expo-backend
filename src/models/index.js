// models/index.js - PostgreSQL Only
const database = require('../config/database');

let models = {};
let initialized = false;

// Model factories for PostgreSQL
const modelFactories = {
    // Core Models
    User: () => require('./postgresql/User')(database.getSequelize()),
    Exhibitor: () => require('./postgresql/Exhibitor')(database.getSequelize()),
    Visitor: () => require('./postgresql/Visitor')(database.getSequelize()),

    // Content Models
    Article: () => require('./postgresql/Article')(database.getSequelize()),
    Manual: () => require('./postgresql/Manual')(database.getSequelize()),
    Media: () => require('./postgresql/Media')(database.getSequelize()),

    // Financial Models
    Invoice: () => require('./postgresql/Invoice')(database.getSequelize()),
    Payment: () => require('./postgresql/Payment')(database.getSequelize()),

    // Exhibition Models
    FloorPlan: () => require('./postgresql/FloorPlan')(database.getSequelize()),
    Requirement: () => require('./postgresql/Requirement')(database.getSequelize()),

    // Product Models
    Product: () => require('./postgresql/Product')(database.getSequelize()),
    Brand: () => require('./postgresql/Brand')(database.getSequelize()),
    Brochure: () => require('./postgresql/Brochure')(database.getSequelize()),

    // Rental Models
    RentalItem: () => require('./postgresql/RentalItem')(database.getSequelize()),
    Furniture: () => require('./postgresql/Furniture')(database.getSequelize()),

    // Configuration Models
    CompressedAirOption: () => require('./postgresql/CompressedAirOption')(database.getSequelize()),
    ElectricalRate: () => require('./postgresql/ElectricalRate')(database.getSequelize()),
    HostessCategory: () => require('./postgresql/HostessCategory')(database.getSequelize()),
    SecurityDeposit: () => require('./postgresql/SecurityDeposit')(database.getSequelize()),
    SecurityGuardConfig: () => require('./postgresql/SecurityGuardConfig')(database.getSequelize()),
    WaterConnectionConfig: () => require('./postgresql/WaterConnectionConfig')(database.getSequelize()),
    HousekeepingConfig: () => require('./postgresql/HousekeepingConfig')(database.getSequelize())
};

async function init() {
    if (initialized) return models;

    console.log('📦 Initializing PostgreSQL models...');

    try {
        const sequelize = database.getSequelize();

        if (!sequelize) {
            throw new Error('❌ PostgreSQL connection not available');
        }

        console.log('🔄 Loading PostgreSQL models...');

        for (const modelName of Object.keys(modelFactories)) {
            try {
                models[modelName] = modelFactories[modelName]();
                console.log(`✅ Loaded model: ${modelName}`);
            } catch (err) {
                console.error(`❌ Failed loading model ${modelName}:`, err.message);
            }
        }

        // Setup associations
        console.log('🔗 Setting up associations...');
        for (const modelName of Object.keys(models)) {
            if (models[modelName]?.associate) {
                try {
                    models[modelName].associate(models);
                    console.log(`✅ Associated: ${modelName}`);
                } catch (err) {
                    console.warn(`⚠️ Association failed for ${modelName}:`, err.message);
                }
            }
        }

        // Sync database
        console.log('🗄️ Syncing database models...');
        try {
            await sequelize.sync({
                alter: process.env.NODE_ENV === 'development',
                force: false
            });
            console.log('✅ Database synced successfully');
        } catch (syncError) {
            console.error('❌ Database sync failed:', syncError.message);
        }

        initialized = true;
        console.log('🎯 Models initialized successfully');
        console.log('📋 Available models:', Object.keys(models).join(', '));

        return models;
    } catch (error) {
        console.error('❌ Failed to initialize models:', error.message);
        throw error;
    }
}

function getModel(name) {
    if (!initialized) {
        throw new Error('Models not initialized. Call init() first.');
    }
    if (models[name]) return models[name];
    throw new Error(`Model "${name}" not found. Available: ${Object.keys(models).join(', ')}`);
}

function getAllModels() {
    return models;
}

function clear() {
    models = {};
    initialized = false;
}

module.exports = {
    init,
    getModel,
    getAllModels,
    clear
};