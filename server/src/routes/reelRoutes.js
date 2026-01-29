const express = require("express");
const { isLogin } = require("../middlewares/isLogin");
const {
  createReel,
  getAllReels,
  getReelsForyouFeed,
  getUserProfileReels,
  incrementLike,
  addCommentOnReel,
  deleteAReel,
  togglePrivacy,
} = require("../controllers/reelController");
const { uploadVideo, videoUploadMiddleware } = require("../utils/cloudinary");
const router = express.Router();

//routes-protected
router.post(
  "/",
  isLogin,
  uploadVideo.single("reel"),
  videoUploadMiddleware,
  createReel,
);

router.get("/me", isLogin, getAllReels);
router.get("/feed", isLogin, getReelsForyouFeed);
router.get("/user/:userId", isLogin, getUserProfileReels);

router.patch("/:id/like", isLogin, incrementLike);
router.patch("/:id/comment", isLogin, addCommentOnReel);
router.delete("/:id", isLogin, deleteAReel);
router.patch("/:id/privacy", isLogin, togglePrivacy);

module.exports = router;
