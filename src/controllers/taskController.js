const { createTask, getUserTasks, updateTask, deleteTask, getTaskById } = require('../models/taskModel');

// Create new task
const createNewTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }

        await createTask(title, description || '', req.user.id);
        res.status(201).json({ message: "Task created successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all user's tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await getUserTasks(req.user.id);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update task
const updateUserTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const { id } = req.params;

        const task = await getTaskById(id, req.user.id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        await updateTask(id, title || task.title, description || task.description, status || task.status, req.user.id);
        res.json({ message: "Task updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete task
const deleteUserTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await getTaskById(id, req.user.id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        await deleteTask(id, req.user.id);
        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createNewTask,
    getTasks,
    updateUserTask,
    deleteUserTask
};
