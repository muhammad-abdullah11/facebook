const Post = require("../models/postModel");
const User = require("../models/userModel")


// Create a new post
exports.createPost = async (req, res) => {
  try {
    const { content, location, feeling, backgroundColor } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: "Post type and content are required" });
    };
    const newPost = new Post({
      userId: req.userId,
      content,
      location,
      feeling,
      backgroundColor,
    });
    await newPost.save();
    res.status(201).json({ success: true, message: "Post created successfully", post: newPost });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

//post image
module.exports.newPost = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const newPost = new Post({
      userId: req.userId,
      caption: req.body.caption,
      mediaUrl: req.uploadInfo.url,
      details: {
        width: req.uploadInfo.width,
        height: req.uploadInfo.height,
        size: req.uploadInfo.size
      }
    });
    await newPost.save()
    return res.status(200).json({ message: "new Post created successfully", imgUrl: req.uploadInfo.url });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//getallpost-loginUser
module.exports.getAllPostsLoginUser = async (req, res) => {
  const userId = req.userId;
  try {
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }

    const posts = await Post.find({ userId })
      .populate("userId", "fullName profilePic _id isVerified followers")
      .populate("comments.user", "fullName profilePic _id isVerified")
      .sort({ createdAt: -1 });

    if (posts.length === 0) {
      return res.status(200).json({ message: "No post found", posts: [] });
    }

    return res.status(200).json({
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//getallposts-expect-loginUser
module.exports.getForYouFeed = async (req, res) => {
  try {
    const posts = await Post.find({ userId: { $ne: req.userId }, isPublic: true })
      .populate("userId", "fullName profilePic _id isVerified followers")
      .populate("comments.user", "fullName profilePic _id isVerified")
      .sort({ createdAt: -1 });
    if (!posts) {
      return res.status(404).json({ message: "No posts found" });
    }
    return res.status(200).json({ message: "Posts fetched successfully", posts });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

//getuserprofileposts
module.exports.getUserProfilePosts = async (req, res) => {
  try {
    const { userId } = req.params;
    const query = { userId };
    if (req.userId?.toString() !== String(userId)) {
      query.isPublic = true;
    }
    const posts = await Post.find(query)
      .populate("userId", "fullName profilePic followers following bio _id isVerified")
      .populate("comments.user", "fullName profilePic _id isVerified")

    if (!posts) {
      return res.status(404).json({ message: "No posts found" });
    }
    return res.status(200).json({ message: "Posts fetched successfully", posts });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
}

//toggle-post-like
module.exports.incrementLike = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }

    const userId = req.userId.toString();
    const hasLiked = post.likedUsers.some(u => u.toString() === userId);

    if (hasLiked) {
      post.likes -= 1;
      post.likedUsers = post.likedUsers.filter(u => u.toString() !== userId);
    } else {
      post.likes += 1;
      post.likedUsers.push(userId);
    }

    await post.save();

    return res.status(200).json({
      message: "Post like count updated",
      likes: post.likes,
      likedUsers: post.likedUsers,
      liked: !hasLiked
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

//add a comment to a specific post by post id
module.exports.addCommentOnPost = async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;
  if (!comment) {
    return res.status(400).json({ message: "comment is required" });
  }
  try {
    const post = await Post.findByIdAndUpdate(
      id,
      {
        $push: { comments: { user: req.userId, comment } },
      },
      { new: true }
    ).populate("comments.user", "fullName profilePic _id isVerified")
      .populate("userId", "fullName profilePic _id isVerified followers");

    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    };
    return res.status(200).json({ message: "comment created successfully", post });

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

//delete a post
module.exports.deleteAPost = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findOneAndDelete({ _id: id, userId: req.userId });
    if (!post) {
      return res.status(403).json({ message: "You can only delete your own posts" })
    }
    return res.status(200).json({ message: "Post deleted successfully!" })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

// toggle public and private
module.exports.togglePrivacy = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findOne({ _id: id, userId: req.userId });
    if (!post) {
      return res.status(403).json({ message: "You can only change the privacy of your own posts" })
    }
    if (post.isPublic) {
      post.isPublic = false;
      await post.save();
      res.status(200).json({ message: "Post Private successfully!", post })
    }
    else {
      post.isPublic = true;
      await post.save();
      res.status(200).json({ message: "Post Public successfully!", post })
    }

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
};

//edit a post contains image
module.exports.editPostContainsImage = async (req, res) => {
  const { id } = req.params;
  const { caption, location, feeling } = req.body;
  const mediaUrl = req.uploadInfo?.url;

  try {
    const updates = {};

    if (caption !== undefined) updates.caption = caption;
    if (location !== undefined) updates.location = location;
    if (feeling !== undefined) updates.feeling = feeling;
    if (mediaUrl !== undefined) updates.mediaUrl = mediaUrl;

    const post = await Post.findOneAndUpdate({ _id: id, userId: req.userId }, updates, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }

    return res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

//edit a post contains text only
module.exports.editPostContainsTextOnly = async (req, res) => {
  const { id } = req.params;
  const { content, caption, location, feeling } = req.body;

  try {
    const updates = {};
    if (content !== undefined) updates.content = content;
    if (caption !== undefined) updates.caption = caption;
    if (location !== undefined) updates.location = location;
    if (feeling !== undefined) updates.feeling = feeling;

    const post = await Post.findOneAndUpdate({ _id: id, userId: req.userId }, updates, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }

    return res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// get a specific post
module.exports.getAParticularPost = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found!" })
    }
    return res.status(200).json({ message: "Post fetched successfully", post })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}
