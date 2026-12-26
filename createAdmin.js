
const bcrypt = require("bcrypt");
const AdminUser = require("./models/AdminUser");
require("dotenv").config();

const createAdmin = async () => {
    try {
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
    throw new Error("Admin credentials are missing from .env");
}
                const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await AdminUser.findOneAndUpdate(
            { email },
            {
                name: "Admin",
                email,
                password: hashedPassword,
                role: "admin"
            },
            {
                new: true,
                upsert: true
            }
        );

        console.log("Admin account ready.");
        console.log("Email:", admin.email);
        

        process.exit(0);
    } catch (error) {
        console.error("Error creating/updating admin:", error);
        process.exit(1);
    }
};

createAdmin().catch((error) => {
    console.error("Error creating/updating admin:", error);
    process.exit(1);
});