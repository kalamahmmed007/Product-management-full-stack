import Review from "../../models/Review.js"

export const getReviews = async (_, res) => {
    res.json(await Review.find().populate("user product"))
}

export const deleteReview = async (req, res) => {
    await Review.findByIdAndDelete(req.params.id)
    res.json({ message: "Review removed" })
}
