const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(bodyParser.json());


app.post('/api/users', (req, res) => {
  const { name, email, phone, date, number_person } = req.body;
  db.query('INSERT INTO users (name,email, phone, date, number_person) VALUES (?,?,?,?,?)',
    [name, email, phone, date, number_person],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'User created', id: result.insertId });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));