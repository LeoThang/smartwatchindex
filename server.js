const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper function to read database
function readDatabase() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data);
        }
        return { emails: [] };
    } catch (error) {
        console.error('Error reading database:', error);
        return { emails: [] };
    }
}

// Helper function to write to database
function writeDatabase(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing to database:', error);
        return false;
    }
}

// API endpoint to save email
app.post('/api/save-email', (req, res) => {
    try {
        const { email } = req.body;

        // Validate email
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Read existing database
        const database = readDatabase();

        // Check if email already exists
        const emailExists = database.emails.some(
            entry => entry.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        // Add new email entry
        const newEntry = {
            email: email.toLowerCase().trim(),
            timestamp: new Date().toISOString(),
            id: Date.now().toString()
        };

        database.emails.push(newEntry);

        // Write to database
        const writeSuccess = writeDatabase(database);

        if (!writeSuccess) {
            return res.status(500).json({
                success: false,
                message: 'Failed to save email to database'
            });
        }

        // Success response
        res.status(201).json({
            success: true,
            message: 'Email saved successfully',
            data: newEntry
        });

    } catch (error) {
        console.error('Error in /api/save-email:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// API endpoint to get all emails (optional, for testing)
app.get('/api/emails', (req, res) => {
    try {
        const database = readDatabase();
        res.json({
            success: true,
            count: database.emails.length,
            emails: database.emails
        });
    } catch (error) {
        console.error('Error in /api/emails:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'EcomTool Backend API',
        endpoints: {
            'POST /api/save-email': 'Save an email address',
            'GET /api/emails': 'Get all saved emails',
            'GET /api/health': 'Health check'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Database file: ${DB_FILE}`);
});

