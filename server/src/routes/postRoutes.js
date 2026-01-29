const express = require("express");
const { isLogin } = require("../middlewares/isLogin");
const {
  createPost,
  newPost,
  getAllPostsLoginUser,
  getForYouFeed,
  getUserProfilePosts,
  incrementLike,
  addCommentOnPost,
  deleteAPost,
  togglePrivacy,
  editPost,
  getAParticularPost,
  editPostContainsImage,
  editPostContainsTextOnly,
} = require("../controllers/postController");

const { uploadImage, imageUploadMiddleware } = require("../utils/cloudinary"); 

const router = express.Router();

//routes-protected
router.post("/", isLogin, createPost);
router.post(
  "/upload",
  isLogin,
  uploadImage.single("post"),
  imageUploadMiddleware,
  newPost,
);
router.get("/me", isLogin, getAllPostsLoginUser);
router.get("/feed", isLogin, getForYouFeed);
router.get("/user/:userId", isLogin, getUserProfilePosts);
router.patch("/:id/like", isLogin, incrementLike);
router.patch("/:id/comment", isLogin, addCommentOnPost);
router.delete("/:id", isLogin, deleteAPost);
router.patch("/:id/privacy", isLogin, togglePrivacy);
router.get("/:id", isLogin, getAParticularPost);
router.put(
  "/:id/image",
  isLogin,
  uploadImage.single("post"),
  imageUploadMiddleware,
  editPostContainsImage,
);

router.put("/:id/text", isLogin, editPostContainsTextOnly);
module.exports = router;
