const db = require('../config/db');

// User model functions
const getUserByEmail = async (email) => {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return users[0];
};

const getUserById = async (id) => {
    const [users] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return users[0];
};

const createUser = async (username, email, hashedPassword, role = 'user') => {
    const sql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
    const result = await db.query(sql, [username, email, hashedPassword, role]);
    return result;
};

module.exports = {
    getUserByEmail,
    getUserById,
    createUser
};
