import Brand from "../../models/Brand.js"

export const getBrands = async (_, res) => {
    res.json(await Brand.find())
}

export const createBrand = async (req, res) => {
    res.status(201).json(await Brand.create(req.body))
}

export const deleteBrand = async (req, res) => {
    await Brand.findByIdAndDelete(req.params.id)
    res.json({ message: "Brand deleted" })
}
