const mongoose = require("mongoose");


const reelSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  isPublic: { type: Boolean ,required:false,default:true}, 

   likes: { type: Number, default: 0 },
    likedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User'}],
    comments:[{
      user:{type: mongoose.Schema.Types.ObjectId, ref: 'User'},
      comment:{type:String}
    }],
   
  shares: { type: Number, default: 0 },
  caption: { type: String ,required:false},
  mediaUrl: { type: String, required: false },
});

const Reel = mongoose.model("Reel", reelSchema);
module.exports = Reel;
