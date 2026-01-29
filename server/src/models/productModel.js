const mongoose = require("mongoose");

// Define the Product schema
const productSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    productImage:{type:String,required:true},
    productName:{type:String,required:true},
    price:{type:String,required:true},
    location:{type:String,required:true},
    description:{type:String,required:true},
    sellerInfo:{
        name:{type:String,required:true},
        phoneNo:{type:String,required:true},
        email:{type:String,required:true},
    },

},{timestamps:true});

const Product = mongoose.model("Product",productSchema);
module.exports= Product;