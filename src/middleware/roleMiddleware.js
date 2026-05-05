const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY || 'your_super_secret_key';

// Verify if user has required role
const authorizeRole = (requiredRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (requiredRoles.includes(req.user.role)) {
            next();
        } else {
            return res.status(403).json({ message: "Forbidden: Insufficient permissions" });
        }
    };
};

module.exports = { authorizeRole };
