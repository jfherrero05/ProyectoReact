const USERS = [
    {
        id: 1,
        email: 'jfherrero@gmail.com',
        // In a real app, this should be hashed. logic will be handled in controller/auth service
        // For this task, we will store it 'as is' or if we want to be fancy we can hash it on startup,
        // but let's keep it simple as per request.
        password: '1234', 
        name: 'JF Herrero'
    }
];

const findUserByEmail = (email) => {
    return USERS.find(user => user.email === email);
};

const findUserById = (id) => {
    return USERS.find(user => user.id === id);
}

module.exports = {
    findUserByEmail,
    findUserById
};
