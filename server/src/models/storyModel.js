const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mediaUrl: { type: String },
},{ timestamps: true});

const Story = mongoose.model('Story', storySchema);

const expiresAfter = new Date(Date.now() - 5* 60 * 1000);


module.exports = { Story, expiresAfter };
