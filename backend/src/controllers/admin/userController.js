import User from "../../models/User.js"

export const getUsers = async (_, res) => {
    res.json(await User.find({ role: "user" }).select("-password"))
}

export const blockUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { isBlocked: true },
        { new: true }
    )
    res.json(user)
}
