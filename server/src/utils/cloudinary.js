const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
require("dotenv").config();

// 1. Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// 2. Specialized Storage for Images
const imageStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "facebook_lite_images",
        allowed_formats: ["jpg", "png", "jpeg","avif", "webp", "gif"],
        resource_type: "image",
    },
});

// 3. Specialized Storage for Videos (Reels, Stories)
const videoStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "facebook_lite_videos",
        resource_type: "video",
        allowed_formats: ["mp4", "mov", "avi", "mkv"],
    },
});

// 4. Multer Instances
const uploadImage = multer({ storage: imageStorage });
const uploadVideo = multer({ storage: videoStorage });

// 5. Middlewares for different resources
const imageUploadMiddleware = async (req, res, next) => {
    if (!req.file) return next();
    try {
        req.uploadInfo = {
            url: req.file.path, 
            publicId: req.file.filename,
            size: req.file.size,
        };
        next();
    } catch (err) {
        console.error("Cloudinary Image Upload Error:", err);
        res.status(500).json({ error: "Image upload failed: " + err.message });
    }
};

const videoUploadMiddleware = async (req, res, next) => {
    if (!req.file) return res.status(400).json({ error: "No video file uploaded" });
    try {
        req.cloudinaryUrl = req.file.path;
        req.uploadInfo = { url: req.file.path };
        next();
    } catch (err) {
        console.error("Cloudinary Video Upload Error:", err);
        res.status(500).json({ error: "Video upload failed: " + err.message });
    }
};

module.exports = {
    uploadImage,
    uploadVideo,
    imageUploadMiddleware,
    videoUploadMiddleware,
    cloudinary
};
