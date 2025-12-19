import Order from "../models/Order.js";

export const generateSalesReport = async (fromDate, toDate) => {
    return await Order.aggregate([
        { $match: { createdAt: { $gte: fromDate, $lte: toDate } } },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: "$totalPrice" },
                totalOrders: { $sum: 1 },
            },
        },
    ]);
};
