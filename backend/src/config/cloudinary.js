const cloudinary = require("cloudinary").v2;

// Cloudinary configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "your_cloud_name",
    api_key: process.env.CLOUDINARY_API_KEY || "your_api_key",
    api_secret: process.env.CLOUDINARY_API_SECRET || "your_api_secret",
    secure: true
});

/**
 * Upload an image to Cloudinary
 * @param {string} filePath - Local path or URL of the image
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<Object>} - Cloudinary response
 */
const uploadImage = async (filePath, folder = "ecommerce") => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder,
            resource_type: "image"
        });
        return result;
    } catch (error) {
        console.error("Cloudinary upload error:", error);
        throw error;
    }
};

/**
 * Delete an image from Cloudinary
 * @param {string} publicId - Cloudinary public_id of the image
 * @returns {Promise<Object>} - Cloudinary response
 */
const deleteImage = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        console.error("Cloudinary delete error:", error);
        throw error;
    }
};

module.exports = {
    cloudinary,
    uploadImage,
    deleteImage
};
