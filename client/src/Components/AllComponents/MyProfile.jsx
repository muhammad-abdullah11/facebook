import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { TbCategory, TbCirclesRelation } from "react-icons/tb";
import { CiCircleChevDown, CiBadgeDollar, CiCamera } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { IoMdAddCircleOutline, IoMdClose } from "react-icons/io";
import { FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { IoLogoYoutube } from "react-icons/io5";
import { VscVerified } from "react-icons/vsc";

import UserPosts from "../Common/UserPosts";
import Reels from "../Common/Reels";
import { AuthContexts } from "../contexts/AuthContext";
import axios from "axios";
import { useNotification } from "../contexts/NotificationContext";

function MyProfile() {

  const navigate = useNavigate();
  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const [posts, setPosts] = useState([]);
  const [reels, setReels] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [currTabb, setCurrTab] = useState("posts");

  const [coverFile, setCoverFile] = useState(null);
  const [profileFile, setProfileFile] = useState(null);

  const [loadingCover, setLoadingCover] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);

  const fetchUserPost = async () => {
    try {
      const res = await axios.get("/api/v1/post/me", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setPosts(
        res.data.posts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
    } catch (err) {
      addNotification("Error fetching posts", "error");
    }
  };

  const fetchUserReels = async () => {
    try {
      const res = await axios.get("/api/v1/reel/me", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setReels(
        res.data.reels.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
    } catch (err) {
      addNotification("Error fetching reels", "error");
    }
  };

  useEffect(() => {
    fetchUserPost();
    fetchUserReels();
  }, []);

  const updateCoverPhoto = async () => {
    if (!coverFile) return;
    setLoadingCover(true);

    const formData = new FormData();
    formData.append("coverPic", coverFile);

    try {
      await axios.put("/api/v1/user/me/cover-pic", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Cover photo updated successfully", "success");
      window.location.reload();
    } catch (err) {
      addNotification("Error updating cover photo", "error");
    } finally {
      setLoadingCover(false);
    }
  };

  // 📌 Profile Photo Upload
  const updateProfilePhoto = async () => {
    if (!profileFile) return;
    setLoadingProfile(true);

    const formData = new FormData();
    formData.append("profilePic", profileFile);

    try {
      await axios.put("/api/v1/user/me/profile-pic", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Profile photo updated successfully", "success");
      window.location.reload();
    } catch (err) {
      addNotification("Error updating profile photo", "error");
    } finally {
      setLoadingProfile(false);
    }
  };


  return (
    <section className="relative">
      {/* Cover photo */}
      <div className="w-full relative">
        <img
          src={coverFile ? URL.createObjectURL(coverFile) : user.coverPic}
          className="w-full h-52 object-cover"
          alt="cover"
        />
        <form encType="multipart/form-data">

          <label className="size-7 bg-gray-200 p-1 rounded-2xl absolute right-3 top-8 flex items-center justify-center cursor-pointer">
            <CiCamera className="text-2xl" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setCoverFile(e.target.files[0])}
            />
          </label>
        </form>

        {/* Show preview & update button */}
        {coverFile && (
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={updateCoverPhoto}
              disabled={loadingCover}
              className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-bold"
            >
              {loadingCover ? "Uploading..." : "Save Cover"}
            </button>
            <button
              onClick={() => setCoverFile(null)}
              className="px-3 py-1 bg-gray-500 text-white rounded-lg text-sm font-bold"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Profile photo */}
      <div>
        <img
          src={profileFile ? URL.createObjectURL(profileFile) : user.profilePic}
          className="object-contain size-32 rounded-full border-2 absolute top-23 left-4"
          alt="profile"
        />
        <form encType="multipart/form-data">
          <label className="bg-gray-200 p-1 rounded-2xl absolute left-36 top-40 flex items-center justify-center cursor-pointer">
            <CiCamera className="text-2xl" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setProfileFile(e.target.files[0])}
            />
          </label>
        </form>
        {/* Show preview & update button */}
        {profileFile && (
          <div className="absolute top-56 left-40 flex gap-2">
            <button
              onClick={updateProfilePhoto}
              disabled={loadingProfile}
              className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-bold"
            >
              {loadingProfile ? "Uploading..." : "Save Profile"}
            </button>
            <button
              onClick={() => setProfileFile(null)}
              className="px-3 py-1 bg-gray-500 text-white rounded-lg text-sm font-bold"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* User info */}
      <div className="p-3 bg-gray-300">
        <div className="flex items-center gap-2 text-3xl">
          <h1 className="font-bold">{user?.fullName || "Username"}</h1>
          {user?.isVerified ? (
            <span className="text-blue-500">
              <VscVerified />
            </span>
          ) : (
            ""
          )}
        </div>
        <div className="flex gap-2">
          <h1>{user.followers?.length || 0} Followers</h1>
          <h1>{user.following?.length || 0} Following</h1>
        </div>
        <p className="mt-1">{user.bio || "No Bio Yet!"}</p>
      </div>

      {/* Add to story & advertise */}
      <section className="flex justify-around my-3 p-3">
        <div className="flex items-center justify-center w-[45%] btn-basic-blue gap-1.5">
          <span className="text-2xl">
            <IoMdAddCircleOutline />
          </span>
          <button onClick={() => navigate("/uploadstory")}>Add to story</button>
        </div>

        <div className="flex items-center justify-center h-12 w-[45%] btn-basic-blue gap-1.5">
          <span className="text-2xl">
            <CiBadgeDollar />
          </span>
          <button>Advertise</button>
        </div>
      </section>

      {/* Details Section */}
      <section className="p-3 bg-gray-100">
        <div className="flex items-center justify-around text-2xl">
          <h1 className="text-2xl font-[cursive] font-bold">Details</h1>
          {!showDetails ? (
            <span onClick={() => setShowDetails(!showDetails)}>
              <CiCircleChevDown />
            </span>
          ) : (
            <span onClick={() => setShowDetails(!showDetails)}>
              <RxCross2 />
            </span>
          )}
        </div>

        {showDetails && (
          <div>
            <div className="border-b-zinc-900 border-b p-3">
              <h1 className="font-bold text-2xl font-[emoji]">Category</h1>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <TbCategory />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2">
                  {user?.category || ""}
                </h1>
              </div>
            </div>

            <div className="border-b-zinc-900 border-b p-3">
              <h1 className="font-bold text-2xl font-[emoji]">Contact Info</h1>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <FaWhatsapp />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2">
                  {user?.contactInfo?.whatsapp || ""}
                </h1>
              </div>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <AiFillTikTok />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2">
                  {user?.contactInfo?.tiktok || ""}
                </h1>
              </div>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <FaInstagram />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2">
                  {user?.contactInfo?.instagram || ""}
                </h1>
              </div>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <IoLogoYoutube />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2 ">
                  {user?.contactInfo?.youtube || ""}
                </h1>
              </div>
            </div>

            <div className="border-b-zinc-900 border-b p-3">
              <h1 className="font-bold text-2xl font-[emoji]">Relationship</h1>
              <div className="flex items-center gap-3.5 text-xl mt-1">
                <span>
                  <TbCirclesRelation />
                </span>
                <h1 className="font-bold font-[ui-rounded] p-2">
                  {user?.relationship || ""}
                </h1>
              </div>
            </div>

            <section className="w-full bg-gray-200 h-12 rounded-2xl my-3 flex items-center justify-center">
              <button
                className="font-medium"
                onClick={() => navigate(`/edituserdetails/${user?._id}`)}
              >
                Edit details
              </button>
            </section>
          </div>
        )}
      </section>

      {/* Tabs */}
      <section>
        <div className="bg-gray-200 flex items-center justify-around font-bold text-2xl mt-2">
          <h1
            className={`cursor-pointer px-4 py-2 rounded-lg ${currTabb === "posts" ? "bg-blue-700 text-white" : ""
              }`}
            onClick={() => setCurrTab("posts")}
          >
            Posts
          </h1>
          <h1
            className={`cursor-pointer px-4 py-2 rounded-lg ${currTabb === "reel" ? "bg-blue-700 text-white" : ""
              }`}
            onClick={() => setCurrTab("reel")}
          >
            Reels
          </h1>
        </div>
        {currTabb === "posts" && <UserPosts post={posts} />}
        {currTabb === "reel" && <Reels reel={reels} />}
      </section>
    </section>
  );
}

export default MyProfile;
