exports.getUsers = (req, res) => {
    res.status(200).json({
        message: "UserController: Successfully fetched all users.",
        users: [
            { id: 1, name: "John Doe", email: "john@example.com" },
            { id: 2, name: "Jane Smith", email: "jane@example.com" }
        ]
    });
};

exports.createUser = (req, res) => {
    const { name, email } = req.body;
    res.status(201).json({
        message: "UserController: Successfully created a new user.",
        user: { id: Date.now(), name, email }
    });
};
