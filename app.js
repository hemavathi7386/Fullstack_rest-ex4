const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Dummy data
let users = [
    { id: 1, name: "Lakshmi" },
    { id: 2, name: "Harika" }
];

// GET route
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// POST route
app.post('/users', (req, res) => {
    const newUser = { id: users.length + 1, ...req.body };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT route
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let user = users.find(u => u.id === id);
    if (user) {
        user.name = req.body.name || user.name;
        res.status(200).json(user);
    } else {
        res.status(404).json({ message: "User not found" });
    }
});

// DELETE route
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);
    res.status(200).json({ message: `User with id ${id} deleted` });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
