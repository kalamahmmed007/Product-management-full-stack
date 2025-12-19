const User = require("../../models/User");
const { generateToken } = require("../../utils/jwt");

exports.register = async (req, res) => {
    const user = await User.create(req.body);
    res.json({ token: generateToken(user), user });
};

exports.login = async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !(await user.matchPassword(req.body.password)))
        return res.status(401).json({ message: "Invalid credentials" });

    res.json({ token: generateToken(user), user });
};
