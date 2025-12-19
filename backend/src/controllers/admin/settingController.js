import Setting from "../../models/Setting.js"

export const getSettings = async (_, res) => {
    res.json(await Setting.findOne())
}

export const updateSettings = async (req, res) => {
    const settings = await Setting.findOneAndUpdate({}, req.body, { new: true, upsert: true })
    res.json(settings)
}
