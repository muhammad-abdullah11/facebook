const Reel = require("../models/reelModel");

// Create a new reel
module.exports.createReel = async (req, res) => {
  try {
    const { caption } = req.body;
    const newReel = new Reel({
      userId: req.userId,
      caption,
      mediaUrl: req.cloudinaryUrl
    });
    await newReel.save();
    return res.status(201).json({ message: "Reel created successfully", reel: newReel });
  } catch (error) {
    console.error("Create Reel Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

//get all reels - login user
module.exports.getAllReels = async (req, res) => {
  try {
    const reels = await Reel.find({ userId: req.userId })
      .populate("userId", "fullName profilePic _id isVerified followers")
      .populate("comments.user", "fullName profilePic _id isVerified");

    if (!reels) {
      return res.status(404).json({ message: "No reels found" });
    }
    return res.status(200).json({ reels });
  } catch (error) {
    console.error("Get All Reels Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

//gerreels - foryou feed
module.exports.getReelsForyouFeed = async (req, res) => {
  try {
    const reels = await Reel.find({ userId: { $ne: req.userId }, isPublic: true })
      .populate("userId", "fullName profilePic _id isVerified followers")
      .populate("comments.user", "fullName profilePic _id isVerified");

    if (!reels) {
      return res.status(404).json({ message: "No reels found" });
    }
    return res.status(200).json({ reels });
  } catch (error) {
    console.error("Get Foryou Feed Reels Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

//getuserprofile
module.exports.getUserProfileReels = async (req, res) => {
  try {
    const { userId } = req.params;
    const query = { userId };
    if (req.userId?.toString() !== String(userId)) {
      query.isPublic = true;
    }
    const reels = await Reel.find(query)
      .populate("userId", "fullName profilePic _id isVerified followers")
      .populate("comments.user", "fullName profilePic _id isVerified")

    if (!reels) {
      return res.status(404).json({ message: "No reels found" });
    }
    return res.status(200).json({ reels });
  } catch (error) {
    console.error("Get User Profile Reels Error:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
}

//increment like and decrement like
module.exports.incrementLike = async (req, res) => {
  const { id } = req.params;
  try {
    const reel = await Reel.findById(id);
    if (!reel) {
      return res.status(404).json({ message: "Reel not found!" });
    }

    const userId = req.userId.toString();
    const hasLiked = reel.likedUsers.some(u => u.toString() === userId);

    if (hasLiked) {
      reel.likes -= 1;
      reel.likedUsers = reel.likedUsers.filter(u => u.toString() !== userId);
    } else {
      reel.likes += 1;
      reel.likedUsers.push(userId);
    }

    await reel.save();

    return res.status(200).json({
      message: "Reel like count updated",
      likes: reel.likes,
      likedUsers: reel.likedUsers,
      liked: !hasLiked
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

//add a comment to a specific post by reel id
module.exports.addCommentOnReel = async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;
  if (!comment) {
    return res.status(400).json({ message: "comment is required" });
  }
  try {
    const reel = await Reel.findByIdAndUpdate(
      id,
      {
        $push: { comments: { user: req.userId, comment } },
      },
      { new: true }
    ).populate("comments.user", "fullName profilePic _id isVerified")
      .populate("userId", "fullName profilePic _id isVerified followers");

    if (!reel) {
      return res.status(404).json({ message: "Reel not found!" });
    };
    return res.status(200).json({ message: "comment created successfully", reel });

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

//delete a post
module.exports.deleteAReel = async (req, res) => {
  const { id } = req.params;
  try {
    const reel = await Reel.findOneAndDelete({ _id: id, userId: req.userId });
    if (!reel) {
      return res.status(403).json({ message: "You can only delete your own reels" })
    }
    return res.status(200).json({ message: "Reel deleted successfully!" })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

// toggle public and private
module.exports.togglePrivacy = async (req, res) => {
  const { id } = req.params;
  try {
    const reel = await Reel.findOne({ _id: id, userId: req.userId });
    if (!reel) {
      return res.status(403).json({ message: "You can only change the privacy of your own reels" })
    }
    if (reel.isPublic) {
      reel.isPublic = false;
      await reel.save();
      res.status(200).json({ message: "Reel Private successfully!", reel })
    }
    else {
      reel.isPublic = true;
      await reel.save();
      res.status(200).json({ message: "Reel Public successfully!", reel })
    }

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
};
