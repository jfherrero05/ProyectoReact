const jwt = require('jsonwebtoken');
const User = require('../models/User');

const login = (email, password) => {
    const user = User.findUserByEmail(email);

    if (!user) {
        const error = new Error('User not found.');
        error.status = 404;
        throw error;
    }

    // Simple password check (plaintext for this task as requested)
    if (user.password !== password) {
        const error = new Error('Invalid password.');
        error.status = 401;
        throw error;
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'supersecretkey123', {
        expiresIn: 86400 // 24 hours
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        accessToken: token
    };
};

module.exports = {
    login
};
