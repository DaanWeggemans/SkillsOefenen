import { userExists, createUser, getUserByEmail } from "../services/user.service.js";
import { createJWT } from "../utils/jwt.js";
import bcrypt from "bcrypt";
import { validateRegister } from "../validations/auth.validations.js";

const login = async (req, res) => {
    const { email, password } = req.body;
    
    const user = await getUserByEmail(email);
    if (!user || !await bcrypt.compare(password, user.password))
        return res.status(401).json({ value: null, succeeded: false, error: "The e-mail or password is incorrect." });

    createJWT(res, user);
    res.json({
        value: null,
        succeeded: true,
        error: null
    });
};

const register = async (req, res) => {
    const { username, email, password } = req.body;
    const errors = validateRegister(username, email, password);
    if (errors.length)
        return res.status(400).json({ value: null, succeeded: false, error: errors });

    const exists = await userExists(username, email);
    if (exists.username_in_use)
        return res.status(401).json({ value: null, succeeded: false, error: [{ key: "username", error: "The username is already in use." }] });

    if (exists.email_in_use)
        return res.status(401).json({ value: null, succeeded: false, error: [{ key: "email", error: "The e-mail is already in use." }] });

    const user = await createUser(username, email, await bcrypt.hash(password, 10));
    createJWT(res, user);
    res.status(201).json({
        value: null,
        succeeded: true,
        error: null
    });
};

const validate = (req, res) => {
    return res.status(200).json({
        value: req.user,
        succeeded: true,
        error: null
    });
};

export { login, register, validate };