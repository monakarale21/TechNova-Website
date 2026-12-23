const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "contacts.json");

// Contact form data receive karna
app.post("/api/contact", (req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields."
        });
    }

    let contacts = [];

    if (fs.existsSync(filePath)) {
        contacts = JSON.parse(fs.readFileSync(filePath, "utf8"));
    }

    const newContact = {
        id: Date.now(),
        name,
        email,
        phone,
        message,
        date: new Date().toLocaleString()
    };

    contacts.push(newContact);

    fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));

    res.json({
        success: true,
        message: "Your message has been submitted successfully!"
    });
});

// Submitted contacts dekhne ke liye
app.get("/api/contacts", (req, res) => {
    const contacts = fs.existsSync(filePath)
        ? JSON.parse(fs.readFileSync(filePath, "utf8"))
        : [];

    res.json(contacts);
});

app.listen(PORT, () => {
    console.log(`TechNova backend running at http://localhost:${PORT}`);
});