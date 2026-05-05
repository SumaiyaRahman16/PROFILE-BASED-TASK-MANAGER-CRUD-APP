const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY || 'your_super_secret_key';

// Generate JWT token
const generateToken = (userId, role) => {
    try {
        const token = jwt.sign(
            { id: userId, role: role },
            SECRET_KEY,
            { expiresIn: '1h' }
        );
        return token;
    } catch (error) {
        throw new Error('Error generating token: ' + error.message);
    }
};

module.exports = { generateToken };
