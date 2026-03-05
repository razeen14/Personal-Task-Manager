const admin = require('../firebaseAdmin');

const db = admin.firestore();
const TASKS_COLLECTION = 'tasks';

const createTask = async (userId, taskData) => {
  const task = {
    title: taskData.title,
    description: taskData.description || '',
    status: 'Pending',
    userId,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };

  const docRef = await db.collection(TASKS_COLLECTION).add(task);
  const doc = await docRef.get();
  return { id: docRef.id, ...doc.data() };
};

const getTasksByUser = async (userId) => {
  const snapshot = await db
    .collection(TASKS_COLLECTION)
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .get();

  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

const getTaskById = async (taskId) => {
  const doc = await db.collection(TASKS_COLLECTION).doc(taskId).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

const updateTask = async (taskId, updates) => {
  const docRef = db.collection(TASKS_COLLECTION).doc(taskId);
  await docRef.update({ ...updates, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
  const doc = await docRef.get();
  return { id: doc.id, ...doc.data() };
};

const deleteTask = async (taskId) => {
  await db.collection(TASKS_COLLECTION).doc(taskId).delete();
};

module.exports = { createTask, getTasksByUser, getTaskById, updateTask, deleteTask };
