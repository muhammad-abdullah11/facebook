const { Story, expiresAfter } = require("../models/storyModel");

//create new story
module.exports.createStory = async(req,res)=>{
    try {
        const story = new Story({userId:req.userId,mediaUrl:req.cloudinaryUrl});
        await story.save();
        return res.status(201).json({message:"New Story is created successfully-expires withIn 5 mint"})
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
};


//get all stories - except login user
module.exports.getAllStories = async(req,res)=>{
    try {
        const stories = await Story.find({ userId: { $ne: req.userId } }).populate("userId", "fullName profilePic");
        if(stories.length==0){
            return res.status(200).json({message:"No Stories found"})
        }
        return res.status(200).json({message:"Stories fetch successfully",stories})
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

//get login user stories
module.exports.getLoginUserStories = async(req,res)=>{
    try {
        const stories = await Story.find({userId:req.userId}).populate("userId", "fullName profilePic");
        if(stories.length==0){
            return res.status(200).json({message:"No Stories found"})
        }
        return res.status(200).json({message:"Stories fetch successfully",stories})
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
};
