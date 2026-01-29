const mongoose = require('mongoose');


// Define the Post schema
const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  isPublic: { type: Boolean ,required:false,default:true}, 
  content: { type: String },
  caption: { type: String ,required:false}, 
  mediaUrl: { type: String ,required:false}, 
  location: { type: String ,required:false},
  feeling: { type: String ,required:false},
  backgroundColor: { type: String ,required:false},

  likes: { type: Number, default: 0 },
  likedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User'}],
  comments:[{
    user:{type: mongoose.Schema.Types.ObjectId, ref: 'User'},
    comment:{type:String}
  }],
  
  shares: { type: Number, default: 0 },
  details:{ type: Object ,required:false}

},{ timestamps: true });

const Post = mongoose.model('Post', postSchema);
module.exports = Post;
