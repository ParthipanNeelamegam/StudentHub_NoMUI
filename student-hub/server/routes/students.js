const express = require('express');
const router  = express.Router();
const Student = require('../models/Student');

// GET all students
router.get('/', async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

// POST create student
router.post('/', async (req, res) => {
  const { name, dept, mark, email } = req.body;
  if (!name || !dept) return res.status(400).json({ error: 'Name and dept are required' });
  const student = await Student.create({ name, dept, mark, email });
  res.status(201).json(student);
});

// PUT update student
router.put('/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!student) return res.status(404).json({ error: 'Not found' });
  res.json(student);
});

// DELETE student
router.delete('/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;
