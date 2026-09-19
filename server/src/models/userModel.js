const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true,minlength: 8,select: false, },
  gender: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },

  role: { type: String, enum: ["user", "brand"], default: "user" },
  bio: { type: String,required:false,default:"No Bio Yet!" },
  profilePic: { type: String,required: false },
  coverPic: { type: String ,required: false},
  category: { type: String, required: false },
  relationship: { type: String, required: false },
  contactInfo: 
    {
      whatsapp: { type: String },
        instagram: { type: String },
        tiktok: { type: String },
        youtube: { type: String },
    },

  isVerified: { type: Boolean, default: false },

  friends: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    }
  ],
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
     
    }
  ],
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    }
  ],
  verifiedOTP:{type:String,required:false},
  verifiedOTPExp:{type:Date,default:Date.now()},

  forgetPassOTP:{type:String,required:false},
  forgetPassOTPExp:{type:Date,default:Date.now()},
  

}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Strip sensitive fields before any serialization (res.json, toObject)
const sensitiveFields = ["password", "verifiedOTP", "verifiedOTPExp", "forgetPassOTP", "forgetPassOTPExp"];
const stripSensitive = (doc, ret) => {
  sensitiveFields.forEach((field) => delete ret[field]);
  return ret;
};
userSchema.set("toJSON", { transform: stripSensitive });
userSchema.set("toObject", { transform: stripSensitive });



const User = mongoose.model("User", userSchema);

module.exports = User;

