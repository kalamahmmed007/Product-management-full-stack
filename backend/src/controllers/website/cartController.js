import Cart from "../../models/Cart.js"
import Product from "../../models/Product.js"

/**
 * 🧾 Get logged-in user's cart
 */
export const getCart = async (req, res) => {
    const cart = await Cart.findOne({ user: req.user.id })
        .populate("items.product", "name price images stock")

    if (!cart) {
        return res.json({ items: [], totalItems: 0, totalPrice: 0 })
    }

    const totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0)
    const totalPrice = cart.items.reduce(
        (sum, i) => sum + i.quantity * i.product.price,
        0
    )

    res.json({ ...cart.toObject(), totalItems, totalPrice })
}

/**
 * ➕ Add item to cart
 */
export const addToCart = async (req, res) => {
    const { productId, quantity = 1 } = req.body

    const product = await Product.findById(productId)
    if (!product) return res.status(404).json({ message: "Product not found" })
    if (product.stock < quantity) {
        return res.status(400).json({ message: "Out of stock" })
    }

    let cart = await Cart.findOne({ user: req.user.id })

    if (!cart) {
        cart = await Cart.create({
            user: req.user.id,
            items: [{ product: productId, quantity }]
        })
    } else {
        const itemIndex = cart.items.findIndex(
            i => i.product.toString() === productId
        )

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity
        } else {
            cart.items.push({ product: productId, quantity })
        }
    }

    await cart.save()
    res.status(201).json(cart)
}

/**
 * 🔄 Update cart item quantity
 */
export const updateCartItem = async (req, res) => {
    const { productId, quantity } = req.body

    if (quantity <= 0) {
        return res.status(400).json({ message: "Invalid quantity" })
    }

    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: "Cart not found" })

    const item = cart.items.find(
        i => i.product.toString() === productId
    )
    if (!item) return res.status(404).json({ message: "Item not found" })

    item.quantity = quantity
    await cart.save()

    res.json(cart)
}

/**
 * ❌ Remove item from cart
 */
export const removeFromCart = async (req, res) => {
    const { productId } = req.params

    const cart = await Cart.findOneAndUpdate(
        { user: req.user.id },
        { $pull: { items: { product: productId } } },
        { new: true }
    )

    res.json(cart)
}

/**
 * 🧹 Clear cart
 */
export const clearCart = async (req, res) => {
    await Cart.findOneAndDelete({ user: req.user.id })
    res.json({ message: "Cart cleared" })
}
