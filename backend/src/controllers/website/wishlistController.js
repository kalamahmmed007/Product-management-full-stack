import Wishlist from "../../models/Wishlist.js"

export const getWishlist = async (req, res) => {
    const wishlist = await Wishlist.findOne({ user: req.user.id })
        .populate("products")

    res.json(wishlist || { products: [] })
}

export const addToWishlist = async (req, res) => {
    const { productId } = req.params

    let wishlist = await Wishlist.findOne({ user: req.user.id })

    if (!wishlist) {
        wishlist = await Wishlist.create({
            user: req.user.id,
            products: [productId]
        })
    } else if (!wishlist.products.includes(productId)) {
        wishlist.products.push(productId)
        await wishlist.save()
    }

    res.json(wishlist)
}

export const removeFromWishlist = async (req, res) => {
    const { productId } = req.params

    const wishlist = await Wishlist.findOneAndUpdate(
        { user: req.user.id },
        { $pull: { products: productId } },
        { new: true }
    )

    res.json(wishlist)
}
