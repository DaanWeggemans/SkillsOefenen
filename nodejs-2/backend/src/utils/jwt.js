import jwt from "jsonwebtoken";
import ms from "ms";

const createJWT = (res, user) => {
    const payload = {
        id: user.id
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        issuer: process.env.JWT_ISSUER,
        audience: process.env.JWT_AUDIENCE,
        expiresIn: process.env.JWT_EXPIRES_IN
    });

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: ms(process.env.JWT_EXPIRES_IN)
    });

    return token;
};

const validateJWT = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET, {
        issuer: process.env.JWT_ISSUER,
        audience: process.env.JWT_AUDIENCE
    });
}

export { createJWT, validateJWT };