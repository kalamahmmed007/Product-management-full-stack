import Product from "../../models/Product.js"

export const searchProducts = async (req, res) => {
    const { q } = req.query

    const products = await Product.find({
        name: { $regex: q, $options: "i" }
    })

    res.json(products)
}
