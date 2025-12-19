const SSLCommerzPayment = require("sslcommerz-lts");

module.exports = new SSLCommerzPayment(
    process.env.SSL_STORE_ID,
    process.env.SSL_STORE_PASSWORD,
    false
);
exports.sslPay = async (req, res) => {
    const data = {
        total_amount: req.body.amount,
        currency: "BDT",
        tran_id: Date.now().toString(),
        success_url: `${process.env.BASE_URL}/success`,
        fail_url: `${process.env.BASE_URL}/fail`,
        cus_name: req.user.name,
        cus_email: req.user.email,
    };

    const response = await sslcz.init(data);
    res.json({ url: response.GatewayPageURL });
};
