const express = require("express");
const { isLogin } = require("../middlewares/isLogin");
const { uploadVideo, videoUploadMiddleware } = require("../utils/cloudinary");
const {
  createStory,
  getAllStories,
  getLoginUserStories,
} = require("../controllers/storyController");
const router = express.Router();

router.post(
  "/",
  isLogin,
  uploadVideo.single("story"),
  videoUploadMiddleware,
  createStory,
);

router.get("/", isLogin, getAllStories);
router.get("/me", isLogin, getLoginUserStories);

module.exports = router;
