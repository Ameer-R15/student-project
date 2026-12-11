
const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

// HOME API
app.get('/', (req, res) => {
    res.send('Student Management API Running');
});

// GET ALL STUDENTS
app.get('/students', (req, res) => {
    db.query('SELECT * FROM students', (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.json(result);
    });
});

// GET STUDENT BY ID
app.get('/students/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'SELECT * FROM students WHERE id = ?',
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});

// ADD STUDENT
app.post('/students', (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        'INSERT INTO students (name, email, course) VALUES (?, ?, ?)',
        [name, email, course],
        (err, result) => {
            if (err) return res.status(500).send(err);

            res.json({
                message: 'Student added successfully',
                id: result.insertId
            });
        }
    );
});

// UPDATE STUDENT
app.put('/students/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, course } = req.body;

    db.query(
        'UPDATE students SET name=?, email=?, course=? WHERE id=?',
        [name, email, course, id],
        (err, result) => {
            if (err) return res.status(500).send(err);

            res.json({ message: 'Student updated successfully' });
        }
    );
});

// DELETE STUDENT
app.delete('/students/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM students WHERE id=?',
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);

            res.json({ message: 'Student deleted successfully' });
        }
    );
});

// SERVER PORT
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
