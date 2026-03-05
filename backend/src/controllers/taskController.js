const firestoreService = require('../services/firestoreService');
const { AppError } = require('../middleware/errorHandler');

// POST /tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      throw new AppError('Title is required.', 400);
    }
    const task = await firestoreService.createTask(req.user.uid, {
      title: title.trim(),
      description: description ? description.trim() : '',
    });
    res.status(201).json({ message: 'Task created', task });
  } catch (err) {
    next(err);
  }
};

// GET /tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await firestoreService.getTasksByUser(req.user.uid);
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
};

// PATCH /tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, title, description } = req.body;

    const existingTask = await firestoreService.getTaskById(id);
    if (!existingTask) throw new AppError('Task not found.', 404);
    if (existingTask.userId !== req.user.uid) throw new AppError('Forbidden.', 403);

    const allowedStatuses = ['Pending', 'Completed'];
    if (status && !allowedStatuses.includes(status)) {
      throw new AppError('Status must be Pending or Completed.', 400);
    }

    const updates = {};
    if (status) updates.status = status;
    if (title) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();

    const task = await firestoreService.updateTask(id, updates);
    res.json({ message: 'Task updated', task });
  } catch (err) {
    next(err);
  }
};

// DELETE /tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const existingTask = await firestoreService.getTaskById(id);
    if (!existingTask) throw new AppError('Task not found.', 404);
    if (existingTask.userId !== req.user.uid) throw new AppError('Forbidden.', 403);

    await firestoreService.deleteTask(id);
    res.json({ message: 'Task deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
