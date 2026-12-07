import database from "./../config/database.js";

const userExists = async (username, email) => {
    const [rows] = await database.query(`
        SELECT (
            SELECT 1
            FROM users
            WHERE username = ?
        ) as 'username_in_use', (
            SELECT 1
            FROM users
            WHERE email = ?
        ) as 'email_in_use'
    `, [username, email]);
    
    return rows[0];
};

const createUser = async (username, email, password) => {
    const [rows] = await database.query(`
        INSERT INTO users (id, username, email, password)
        VALUES (UUID(), ?, ?, ?)
    `, [username, email, password]);

    return await getUserByEmail(email);
};

const getUserByEmail = async (email) => {
    const [rows] = await database.query(`
        SELECT * FROM users
        WHERE email = ?
    `, [email]);

    return rows[0];
};

export { userExists, createUser, getUserByEmail };