const User = require("../models/userModel");
const generateToken = require("../utils/jwt");
const bcrypt = require("bcrypt");
const sendMail = require("../utils/nodemailer")


//user register
module.exports.register = async (req, res) => {
  const { fullName, email, password, dateOfBirth, gender } = req.body;

  try {
    if (!fullName || !email || !password || !dateOfBirth || !gender) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const isUser = await User.findOne({ email });
    if (isUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const verifiedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    const verifiedOTPExp = Date.now() + 10 * 60 * 1000;

    const user = new User({
      fullName,
      email,
      password,
      dateOfBirth,
      gender,
      verifiedOTP,
      verifiedOTPExp
    });

    await user.save();

    await sendMail(
      email,
      "Welcome to Facebook Lite - Verify Your Email",
      `Hello ${fullName},

Welcome to Facebook Lite! Please use the following OTP to verify your email address:

OTP: ${verifiedOTP}

This OTP will expire in 10 minutes.

Best regards,
Facebook Lite Team`
    );

    const token = generateToken(user, res);

    const userResponse = user.toObject();
    delete userResponse.password;
    return res
      .status(201)
      .json({ message: "User registered successfully. Verification email sent!", user: userResponse, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//user login
module.exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(400)
        .json({ message: "Email or Password are incorrect!" });
    }

    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return res
        .status(400)
        .json({ message: "Email or Password are incorrect!" });
    }

    const token = generateToken(user, res);

    const userResponse = user.toObject();
    delete userResponse.password;

    return res
      .status(200)
      .json({ message: "User login successfully", user: userResponse, token });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//user logout
module.exports.logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return res.status(200).json({ message: "User logout successfully" });

  } catch (error) {

    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

//get curr user
module.exports.currUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res
        .status(400)
        .json({ message: "User NOT found!" });
    }
    return res
      .status(201)
      .json({ message: "fetch currUser", user });
  } catch (error) {

    console.error(error);
    return res.status(500).json({ message: "Internal server error" });

  }
}

//update profile picture
module.exports.updateProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.profilePic = req.uploadInfo.url;
    await user.save();
    return res.status(200).json({ message: "Profile picture updated successfully", imgUrl: req.uploadInfo.url });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//update cover picture
module.exports.updateCoverPicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.coverPic = req.uploadInfo.url;
    await user.save();

    return res.status(200).json({ message: "Profile picture updated successfully", imgUrl: req.uploadInfo.url });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};


//edit user details
module.exports.editUserDetails = async (req, res) => {
  const { category, contactInfo, relationship } = req.body;
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (category) user.category = category;
    if (contactInfo) user.contactInfo = contactInfo;
    if (relationship) user.relationship = relationship;
    await user.save();
    return res.status(200).json({ message: "User details updated successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }

}

//get user by id
module.exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await
      User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "User fetched successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

//get-verified-badge
module.exports.getVerifiedOtp = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (user.isVerified) {
      return res.status(200).json({ message: "User is already verified!" });
    }
    const verifiedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    await sendMail(
      user.email,
      "Account Verification OTP",
      `Hello ${user.fullName}!
       Your account verification OTP is: ${verifiedOTP}.
       It will expire in 5 minutes.`
    );
    user.verifiedOTP = verifiedOTP;
    user.verifiedOTPExp = Date.now() + 5 * 60 * 1000;;

    await user.save();
    return res.status(200).json({ message: "OTP has been sent to your email! (Expires in 5 minutes)" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
}

//verified-OTP & give verified badge---
module.exports.getVerifiedBadge = async (req, res) => {
  try {
    const { otp } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (otp !== user.verifiedOTP) {
      return res.status(400).json({ message: "You entered the wrong OTP!" });
    }

    if (user.verifiedOTPExp < Date.now()) {
      return res.status(400).json({ message: "OTP has expired!" });
    }

    user.isVerified = true;
    user.verifiedOTP = null;
    user.verifiedOTPExp = null;
    await user.save();

    return res.status(200).json({ message: "User verified successfully!" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};


//get all users-except -login-user
module.exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    if (users.length === 0) {
      return res.status(200).json({ message: "No Users Found!", users: [] });
    }
    return res.status(200).json({ message: "Users Found successfully!", users });

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

//toggle follow
module.exports.toggleFollow = async (req, res) => {
  const { id } = req.params;

  try {

    if (id === req.userId) {
      return res.status(400).json({ message: "You cannot follow yourself!" });
    }

    const user = await User.findById(id);
    const currUser = await User.findById(req.userId);

    if (!user || !currUser) {
      return res.status(404).json({ message: "User not found!" });
    }


    if (!user.followers.includes(req.userId)) {
      user.followers.push(req.userId);
      await user.save();
      currUser.following.push(user._id);
      await currUser.save();
      res
        .status(200)
        .json({ message: "Follow user successfully", followers: user.followers.length, following: currUser.following.length });
    }
    else {
      user.followers.pull(req.userId);
      await user.save();
      currUser.following.pull(user._id);
      await currUser.save();

      res
        .status(200)
        .json({ message: "UnFollow user successfully", followers: user.followers.length, following: currUser.following.length });
    }

  } catch (error) {
    console.error("Toggle Follow Error:", error);
    return res.status(500).json({ message: "Internal server error!" });
  }
};

