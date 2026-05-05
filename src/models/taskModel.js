const db = require('../config/db');

// Task model functions
const createTask = async (title, description, userId) => {
    const sql = 'INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)';
    return await db.query(sql, [title, description, userId]);
};

const getUserTasks = async (userId) => {
    const [tasks] = await db.query('SELECT * FROM tasks WHERE user_id = ?', [userId]);
    return tasks;
};

const updateTask = async (id, title, description, status, userId) => {
    const sql = 'UPDATE tasks SET title=?, description=?, status=? WHERE id=? AND user_id=?';
    return await db.query(sql, [title, description, status, id, userId]);
};

const deleteTask = async (id, userId) => {
    return await db.query('DELETE FROM tasks WHERE id=? AND user_id=?', [id, userId]);
};

const getTaskById = async (id, userId) => {
    const [tasks] = await db.query('SELECT * FROM tasks WHERE id=? AND user_id=?', [id, userId]);
    return tasks[0];
};

const getAllTasks = async () => {
    // Some databases may not include a `created_at` column; order by id for compatibility
    const [tasks] = await db.query('SELECT t.*, u.username, u.email FROM tasks t JOIN users u ON t.user_id = u.id ORDER BY t.id DESC');
    return tasks;
};

module.exports = {
    createTask,
    getUserTasks,
    updateTask,
    deleteTask,
    getTaskById
    ,getAllTasks
};
