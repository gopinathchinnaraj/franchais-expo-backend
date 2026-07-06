require("dotenv").config();

const database = require("./config/database");
const models = require("./models");

(async () => {
    try {
        console.log("Connecting database...");
        await database.connect();

        console.log("Initializing models...");
        await models.init();

        const User = models.getModel("User");

        // Check if admin exists
        const existing = await User.findOne({
            where: {
                email: "admin@example.com"
            }
        });

        if (existing) {
            console.log("✅ Admin already exists");
            process.exit(0);
        }

        // Create admin (password will be hashed automatically)
        await User.create({
            name: "Administrator",
            email: "admin@example.com",
            password: "admin123",
            role: "admin",
            status: "active",
            phone: null,
            settings: {}
        });

        console.log("✅ Admin created successfully");
        process.exit(0);

    } catch (err) {
        console.error(err);
        process.exit(1);
    }
})();