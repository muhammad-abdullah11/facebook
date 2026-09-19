const Product = require("../models/productModel");


//create product 
module.exports.createProduct = async (req, res) => {
    try {
        const { productName, price, location, description, sellerInfo } = req.body;
        if (!productName || !price || !location || !description || !sellerInfo) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        if (!req.uploadInfo?.url) {
            return res.status(400).json({ message: "Product image is required!" });
        }

        let parsedSellerInfo;
        try {
            parsedSellerInfo = typeof sellerInfo === "string" ? JSON.parse(sellerInfo) : sellerInfo;
        } catch (parseError) {
            return res.status(400).json({ message: "Invalid sellerInfo format" });
        }

        const product = new Product({
            userId: req.userId,
            productImage: req.uploadInfo.url,
            productName,
            price,
            location,
            description,
            sellerInfo: parsedSellerInfo
        });

        await product.save();
        return res.status(201).json({ message: "New product added successfully!", product });

    } catch (error) {
        console.error("Create Product Error:", error);
        return res.status(500).json({ message: error.message || "Internal server error!" });
    }
}


//getall products- of login user
module.exports.getAllProductsOfLoginUser = async (req, res) => {
    try {
        const products = await Product.find({ userId: req.userId });
        if (products.length === 0) {
            return res.status(200).json({ message: "No products found!", products: [] });
        }
        return res.status(200).json({ message: "Products found successfully", products });

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });

    }
}

//getall products- except login user
module.exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({ userId: { $ne: req.userId } });
        if (products.length === 0) {
            return res.status(200).json({ message: "No products found!", products: [] });
        }
        return res.status(200).json({ message: "Products found successfully", products });

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });

    }
}

//get product by id
module.exports.getProductById = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findOne({ _id: id });
        if (!product) {
            return res.status(404).json({ message: "No product Found!" })
        };

        return res.status(200).json({ message: "Product by Id", product });

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}