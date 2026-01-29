import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineLike } from "react-icons/ai";
import { FaRegCommentDots } from "react-icons/fa6";
import { RiShareForwardLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { VscVerified } from "react-icons/vsc";
import { IoIosArrowDropup } from "react-icons/io";
import { FiTrash2, FiLock } from "react-icons/fi";
import { MdPublic } from "react-icons/md";
import axios from "axios";

import likeSound from "../../assets/audios/likeSound.mp3";
import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

function Reels({ reel: initialReels }) {

  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const navigate = useNavigate();

  const [reels, setReels] = useState(initialReels || []);
  const [currReel, setCurrReel] = useState(null);
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [showReelMenu, setShowReelMenu] = useState(false);

  useEffect(() => {
    setReels(initialReels);
  }, [initialReels]);

  const submitComment = async () => {
    try {
      const res = await axios.patch(
        `/api/v1/reel/${currReel._id}/comment`,
        { comment },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );
      addNotification(res.data.message, "success");

      const updatedReel = res.data.reel;
      setReels(reels.map(r => r._id === updatedReel._id ? updatedReel : r));
      setCurrReel(updatedReel);
      setComment("");
    } catch (error) {
      addNotification("Failed to add comment", "error");
    }
  };

  const deleteReel = async (id) => {
    try {
      const res = await axios.delete(`/api/v1/reel/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res.data.message, "success");
      setReels(reels.filter((reel) => reel._id !== id));
      setCurrReel(null);
      setShowReelMenu(false);
    } catch (error) {
      addNotification("Failed to delete reel", "error");
    }
  };

  const togglePrivacy = async (id) => {
    try {
      const res = await axios.patch(`/api/v1/reel/${id}/privacy`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res.data.message, "success");
      setReels(
        reels.map((reel) =>
          reel._id === id ? { ...reel, isPublic: res.data.reel.isPublic } : reel
        )
      );
      setShowReelMenu(false);
    } catch (error) {
      addNotification("Failed to toggle privacy", "error");
    }
  };

  const toggleLike = async (id) => {
    try {
      const res = await axios.patch(`/api/v1/reel/${id}/like`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      new Audio(likeSound).play();
      setReels(
        reels.map((reel) =>
          reel._id === id ? { ...reel, likes: res.data.likes, likedUsers: res.data.likedUsers } : reel
        )
      );
    } catch (error) {
      addNotification("Failed to like reel", "error");
    }
  };



  return (
    <section className="bg-gray-100 min-h-screen">
      <div className="flex gap-3 p-4">
        <button
          className="btn-basic-white"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
        <button
          className="btn-basic-blue"
          onClick={() => navigate("/uploadreel")}
        >
          Upload Reel
        </button>
      </div>

      {reels.map((reel) => (
        <div className="relative mb-12" key={reel._id}>
          <div className="flex justify-center">
            <motion.video
              className="h-[80vh] rounded-xl shadow-lg"
              muted
              autoPlay
              controls
              src={reel.mediaUrl}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Caption & User */}
          <motion.div
            className="absolute bottom-24 left-5 text-white max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="bg-black/60 px-3 py-1 rounded-lg text-sm font-medium">
              {reel.caption}
            </h1>
            <div className="flex gap-3 items-center mt-2">
              <h2 className="btn-basic-gray">
                {reel.userId.fullName}
              </h2>
              <button
                className="btn-basic-blue"
                onClick={() => navigate(`/userprofile/${reel.userId._id}`)}
              >
                Visit Profile
              </button>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="absolute bottom-24 right-4 bg-black/70 rounded-2xl p-3 flex flex-col gap-5 text-white text-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-col items-center gap-1">
              <span onClick={() => toggleLike(reel._id)}><AiOutlineLike /></span>
              <button >
                {reel?.likes || 0} Likes
              </button>
            </div>

            <div
              onClick={() => {
                setCurrReel(reel);
                setShowComments(!showComments);
              }}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <FaRegCommentDots />
              <span>Comment</span>
            </div>

            <div className="flex flex-col items-center gap-1 cursor-pointer">
              <RiShareForwardLine />
              <span>Share</span>
            </div>

            {reel?.userId?._id?.toString() === user._id?.toString() && (
              <button
                onClick={() => {
                  setCurrReel(reel);
                  setShowReelMenu(!showReelMenu);
                }}
                className="text-xl font-bold"
              >
                ...
              </button>
            )}
          </motion.div>

          {/* Reel Menu */}
          <AnimatePresence>
            {showReelMenu && reel?._id === currReel?._id && (
              <motion.div
                className="absolute top-12 right-16 w-40 bg-white rounded-xl shadow-xl overflow-hidden"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <button
                  onClick={() => deleteReel(reel._id)}
                  className="flex items-center gap-2 px-4 py-2 w-full text-left hover:bg-gray-100 text-red-600"
                >
                  <FiTrash2 /> Delete
                </button>
                <button
                  onClick={() => togglePrivacy(reel._id)}
                  className="flex items-center gap-2 px-4 py-2 w-full text-left hover:bg-gray-100 text-gray-700"
                >
                  {!reel.isPublic ? (
                    <>
                      <FiLock /> Private
                    </>
                  ) : (
                    <>
                      <MdPublic /> Public
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Comments */}
          <AnimatePresence>
            {showComments && reel?._id === currReel?._id && (
              <motion.div
                className="fixed bottom-0 left-0 w-full h-[70vh] bg-white rounded-t-2xl shadow-xl p-4 overflow-y-auto"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <span
                  onClick={() => setShowComments(false)}
                  className="absolute right-6 top-2 text-2xl cursor-pointer"
                >
                  <IoIosArrowDropup />
                </span>
                <h1 className="text-xl font-bold mb-3">All Comments</h1>
                <div className="space-y-3">
                  {currReel?.comments?.map((text, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-gray-100 rounded-lg p-3"
                    >
                      <img
                        src={text.user.profilePic}
                        alt="profile"
                        className="w-12 h-12 rounded-full cursor-pointer"
                        onClick={() =>
                          navigate(`/userprofile/${text?.user?._id}`)
                        }
                      />
                      <div>
                        <div className="flex items-center gap-1">
                          <h2 className="font-bold">{text?.user?.fullName}</h2>
                          {text?.user?.isVerified && (
                            <VscVerified className="text-blue-600" />
                          )}
                        </div>
                        <p>{text.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <input
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    type="text"
                    placeholder="Type a comment..."
                    className="flex-1 border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button
                    onClick={submitComment}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold"
                  >
                    Send
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </section>
  );
}

export default Reels;
