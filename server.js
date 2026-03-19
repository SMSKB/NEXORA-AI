require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// This allows Express to read JSON data sent from the HTML form
app.use(express.json());

// This tells Express to serve your HTML files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// The secure login route
app.post('/api/login', (req, res) => {
    const { user, pass } = req.body;
    let isAuthenticated = false;

    // Loop through Environment Variables USER_1 to USER_10
    for (let i = 1; i <= 10; i++) {
        const envUser = process.env[`USER_${i}`];
        const envPass = process.env[`PASS_${i}`];
        
        if (envUser === user && envPass === pass) {
            isAuthenticated = true;
            break;
        }
    }

    if (isAuthenticated) {
        // Send success back to HTML, and tell it to load chartvew.html
        res.json({ success: true, redirect: '/chartvew.html' });
    } else {
        // Send failure message
        res.status(401).json({ success: false, message: 'Invalid User or Password' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Nexora Server securely running on http://localhost:${PORT}`);
});