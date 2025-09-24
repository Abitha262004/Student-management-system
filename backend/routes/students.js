// routes/students.js
const express = require('express');
const router = express.Router();
const pool = require('../db');


// GET all students
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// GET by id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ message: 'Not found' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// CREATE
router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, email, dob, course } = req.body;
        const [result] = await pool.query(
            'INSERT INTO students (first_name,last_name,email,dob,course) VALUES (?, ?, ?, ?, ?)',
            [first_name, last_name, email, dob, course]
        );
        const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
        res.status(201).json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// UPDATE
router.put('/:id', async (req, res) => {
    try {
        const { first_name, last_name, email, dob, course } = req.body;
        await pool.query(
            'UPDATE students SET first_name=?, last_name=?, email=?, dob=?, course=? WHERE id=?',
            [first_name, last_name, email, dob, course, req.params.id]
        );
        const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


// DELETE
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


module.exports = router;