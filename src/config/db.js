const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'mysql@9876!',
    database: process.env.DB_NAME || 'task_manager_db'
});

module.exports = pool.promise();
