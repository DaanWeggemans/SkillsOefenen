import { validateJWT } from "../utils/jwt.js";

export default (req, res, next) => {
    const token = req.body?.token || req.cookies?.jwt;
    if (!token)
        return res.status(401).json({ value: null, succeeded: false, error: "You are not authenticated." });

    try {
        const user = validateJWT(token);
        req.user = user;
        next();
    }
    catch {
        return res.status(401).json({ value: null, succeeded: false, error: "You are not authenticated." });
    }
};