const authService = require('../services/authService');

const login = (req, res) => {
    try {
        const { email, password } = req.body;
        const result = authService.login(email, password);
        res.status(200).send(result);
    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ message: error.message });
        }
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    login
};
