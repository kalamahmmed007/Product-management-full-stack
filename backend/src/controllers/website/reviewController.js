import Review from "../../models/Review.js"
import Product from "../../models/Product.js"

export const addReview = async (req, res) => {
    const { rating, comment } = req.body
    const { productId } = req.params

    const already = await Review.findOne({
        user: req.user.id,
        product: productId
    })

    if (already) {
        return res.status(400).json({ message: "Already reviewed" })
    }

    const review = await Review.create({
        user: req.user.id,
        product: productId,
        rating,
        comment
    })

    await Product.findByIdAndUpdate(productId, {
        $push: { reviews: review._id }
    })

    res.status(201).json(review)
}

export const getMyReviews = async (req, res) => {
    const reviews = await Review.find({ user: req.user.id })
        .populate("product", "name price")

    res.json(reviews)
}

export const deleteReview = async (req, res) => {
    await Review.findByIdAndDelete(req.params.id)
    res.json({ message: "Review deleted" })
}
