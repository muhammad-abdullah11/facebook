const express = require("express");
const {
  register,
  login,
  logout,
  currUser,
  updateProfilePicture,
  updateCoverPicture,
  editUserDetails,
  getUserById,
  getVerified,
  getVerifiedOtp,
  getVerifiedBadge,
  getAllUsers,
  toggleFollow
} = require("../controllers/userController");

const { uploadImage, imageUploadMiddleware } = require("../utils/cloudinary"); 
const { isLogin } = require("../middlewares/isLogin");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", isLogin, currUser);
router.put("/me", isLogin, editUserDetails);
router.put("/me/profile-pic", isLogin, uploadImage.single("profilePic"), imageUploadMiddleware, updateProfilePicture);
router.put("/me/cover-pic", isLogin, uploadImage.single("coverPic"), imageUploadMiddleware, updateCoverPicture);



router.get("/verify/otp", isLogin, getVerifiedOtp);
router.post("/verify/badge", isLogin, getVerifiedBadge);

router.get("/", isLogin, getAllUsers);
router.get("/:id", isLogin, getUserById);
router.patch("/follow/:id", isLogin, toggleFollow);






module.exports = router;
