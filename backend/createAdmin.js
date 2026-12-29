const db = require("./config/db");
const bcrypt = require("bcryptjs");

const username = "admin";
const password = "Admin@123";

async function createAdmin() {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO admins (username, password) VALUES (?, ?)";

        db.query(sql, [username, hashedPassword], (err) => {
            if (err) {
                console.error("Admin creation failed:", err.message);
            } else {
                console.log("Admin account created successfully!");
                console.log("Username: admin");
                console.log("Password: Admin@123");
            }

            db.end();
        });
    } catch (error) {
        console.error(error);
        db.end();
    }
}

createAdmin();