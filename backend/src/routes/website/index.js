const express = require('express');
const router = express.Router();

const websiteAuthRoutes = require('./auth'); // relative to this file
const websiteProductRoutes = require('./products');
const websiteCategoryRoutes = require('./categories');
const websiteCheckoutRoutes = require('./checkout');
const websiteBrandRoutes = require('./brands');
const websiteCartRoutes = require('./cart');
const websiteWishlistRoutes = require('./wishlist');
const websiteOrderRoutes = require('./orders');
const websiteReviewRoutes = require('./reviews');
const websiteProfileRoutes = require('./profile');
const websitePaymentRoutes = require('./payment');
const websiteSearchRoutes = require('./search');
const websiteNewsletterRoutes = require('./newsletter');
const websiteAddressRoutes = require('./addresses');

// mount routers
router.use('/auth', websiteAuthRoutes);
router.use('/products', websiteProductRoutes);
router.use('/cart', websiteCartRoutes);
router.use('/checkout', websiteCheckoutRoutes);
router.use('/orders', websiteOrderRoutes);
router.use('/profile', websiteProfileRoutes);
router.use('/reviews', websiteReviewRoutes);
router.use('/wishlist', websiteWishlistRoutes);
router.use('/payment', websitePaymentRoutes);
router.use('/search', websiteSearchRoutes);
router.use('/brands', websiteBrandRoutes);
router.use('/categories', websiteCategoryRoutes);
router.use('/newsletter', websiteNewsletterRoutes);
router.use('/addresses', websiteAddressRoutes);




// ------------------- API INFO ROUTE -------------------
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'E-commerce Website API',
        version: '1.0.0',
        endpoints: {
            auth: '/auth',
            products: '/products',
            cart: '/cart',
            checkout: '/checkout',
            orders: '/orders',
            profile: '/profile',
            reviews: '/reviews',
            wishlist: '/wishlist',
            payment: '/payment',
            search: '/search',
            brands: '/brands',
            categories: '/categories',
            newsletter: '/newsletter',
            addresses: '/addresses',
        },
    });
});

module.exports = router;
