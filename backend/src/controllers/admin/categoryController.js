import Category from "../../models/Category.js"

export const getCategories = async (_, res) => {
    res.json(await Category.find())
}

export const createCategory = async (req, res) => {
    res.status(201).json(await Category.create(req.body))
}

export const updateCategory = async (req, res) => {
    res.json(
        await Category.findByIdAndUpdate(req.params.id, req.body, { new: true })
    )
}

export const deleteCategory = async (req, res) => {
    await Category.findByIdAndDelete(req.params.id)
    res.json({ message: "Category deleted" })
}
