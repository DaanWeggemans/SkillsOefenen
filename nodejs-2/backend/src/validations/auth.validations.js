const validateUsername = (username) => {
    const errors = [];
    if (!username || !username.trim().length)
        errors.push({ key: "username", error: "The username is required." });

    return errors;
};

const validateEmail = (email) => {
    const errors = [];
    if (!email || !email.trim().length) {
        errors.push({ key: "email", error: "The e-mail is required." });
        return errors;
    }

    if (/\s/.test(email))
        errors.push({ key: "email", error: "The e-mail cannot contain spaces." });

    if (!/^[^\s@.]+(?:\.[^\s@.]+)?@[^\s@.]+(?:\.[^\s@.]+){0,2}$/.test(email))
        errors.push({ key: "email", error: "The e-mail must be valid (e.g., name@domain.com)." });

    return errors;
};

const validatePassword = (password, isLogin) => {
    const errors = [];
    if (!password || !password.trim().length) {
        errors.push({ key: "password", error: "The password is required." });
        return errors;
    }

    if (!isLogin) {
        if (/\s/.test(password))
            errors.push({ key: "password", error: "The password cannot contain spaces." });

        if (password.length < 8)
            errors.push({ key: "password", error: "The password must be at least 8 characters long." });

        if (!/[a-z]/.test(password))
            errors.push({ key: "password", error: "The password must include at least one lowercase letter." });

        if (!/[A-Z]/.test(password))
            errors.push({ key: "password", error: "The password must include at least one uppercase letter." });

        if (!/\d/.test(password))
            errors.push({ key: "password", error: "The password must include at least one number." });

        if (!/[^A-Za-z0-9\s]/.test(password))
            errors.push({ key: "password", error: "The password must include at least one special character." });
    }

    return errors;
};

const validateLogin = (email, password) => {
    const errors = [];

    errors.push(...validateEmail(email));
    errors.push(...validatePassword(password, true));
    
    return errors;
}

const validateRegister = (username, email, password) => {
    const errors = [];

    errors.push(...validateUsername(username));
    errors.push(...validateEmail(email));
    errors.push(...validatePassword(password, false));
    
    return errors;
}

export { validateLogin, validateRegister };