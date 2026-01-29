const express = require("express");
const { isLogin } = require("../middlewares/isLogin");
const { createProduct, getAllProductsOfLoginUser, getAllProducts, getProductById } = require("../controllers/productController");
const { uploadImage, imageUploadMiddleware } = require("../utils/cloudinary"); 

const router = express.Router();


router.post("/", isLogin, uploadImage.single("productImage"), imageUploadMiddleware, createProduct);


router.get("/me", isLogin, getAllProductsOfLoginUser);
router.get("/", isLogin, getAllProducts);
router.get("/:id", isLogin, getProductById);




module.exports = router;