const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const Result = require("./src/helpers/result.helpers");

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "root",
    database: "skills_gearhub"
});

app.get('/api/aanvragen', async (request, response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM aanvragen ORDER BY aangemaakt_op DESC');
        response.json(Result.ok({ value: rows }));
    } catch (error) {
        response.status(500).json(Result.fail({ message: error.message }));
    }
});

app.post('/api/aanvragen', async (request, response) => {
    const { name, email, message } = request.body;
    if (!name || !email || !message)
        return response.status(400).json(Result.fail({ message: 'Alle velden zijn verplicht.' }));
        
    try {
        const [result] = await pool.query(
            'INSERT INTO aanvragen (naam, email, bericht) VALUES (?, ?, ?)',
            [name, email, message]
        );

        response.status(201).json(Result.ok({
            value: {
                id: result.insertId,
                name: name,
                email: email,
                message: message
            }
        }));
    } catch (error) {
        response.status(500).json(Result.fail({ message: error.message }));
    }
});

app.post('/api/login', (request, response) => {
    const { username, password } = request.body;
    if (username !== 'admin' || password !== 'skills2026') {
        response.status(401).json(Result.fail({ message: 'Ongeldige inloggegevens' }));
        return;
    }

    response.json(Result.ok({
        value: {
            token:'geheim-skills-token-2026',
            user: 'Beheerder'
        }
    }));
});

app.get('/api/apparaten', async (request, response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM apparaten');
        response.json(Result.ok({ value: rows }));
    } catch (error) {
        response.status(500).json(Result.fail({ message: error.message }));
    }
});

app.put('/api/apparaten/:id', async (request, response) => {
    const { id } = request.params;
    const { status, lent_to } = request.body;

    try {
        await pool.query(
            'UPDATE apparaten SET status = ?, uitgeleend_aan = ? WHERE id = ?',
            [status, status === 'uitgeleend' ? lent_to : null, id]
        );

        response.json(Result.ok({ message: 'Status bijgewerkt' }));
    } catch (error) {
        response.status(500).json(Result.fail({ message: error.message }));
    }
});

app.listen(5001, () => {
    console.log('API draait op http://localhost:5001');
});