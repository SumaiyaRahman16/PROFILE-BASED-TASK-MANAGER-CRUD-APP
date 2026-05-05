const { getAllTasks } = require('../models/taskModel');

const getAllTasksHandler = async (req, res) => {
    try {
        const tasks = await getAllTasks();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAllTasks: getAllTasksHandler };
