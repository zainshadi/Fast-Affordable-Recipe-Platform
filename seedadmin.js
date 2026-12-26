
const bcrypt = require('bcryptjs');
const AdminUser = require('./models/AdminUser');
require('dotenv').config();

async function seedAdmin() {
    try {
        const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;

        if (!email || !password) {
            throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
        }

        const existingAdmin = await AdminUser.findOne({
            email
        });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await AdminUser.create({
            name: 'Admin',
            email,
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin created successfully');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        process.exit();
    }
}

seedAdmin().catch((error) => {
    console.error("Error:", error);
    process.exit(1);
});