import User from "../../models/User.js"
import bcrypt from "bcryptjs"

export const getProfile = async (req, res) => {
    const user = await User.findById(req.user.id).select("-password")
    res.json(user)
}

export const updateProfile = async (req, res) => {
    const { name, email } = req.body

    const user = await User.findByIdAndUpdate(
        req.user.id,
        { name, email },
        { new: true }
    ).select("-password")

    res.json(user)
}

export const changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body

    const user = await User.findById(req.user.id)
    const match = await bcrypt.compare(oldPassword, user.password)

    if (!match) {
        return res.status(400).json({ message: "Old password wrong" })
    }

    user.password = newPassword
    await user.save()

    res.json({ message: "Password updated" })
}
