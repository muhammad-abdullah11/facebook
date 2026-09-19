import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { AiOutlineLike } from "react-icons/ai";
import { FaRegCommentDots } from "react-icons/fa6";
import { CiSaveDown1 } from "react-icons/ci";
import { VscVerified } from "react-icons/vsc";
import { IoIosArrowDropup } from "react-icons/io";
import { FiTrash2, FiEdit3, FiLock } from "react-icons/fi";
import { MdPublic } from "react-icons/md";

import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";
import axios from "axios";

import likeSound from "../../assets/audios/likeSound.mp3";

export default function UserPosts(props) {

  const navigate = useNavigate();
  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const [posts, setPosts] = useState(props.post || []);
  const [showComments, setShowComments] = useState(false);
  const [currPost, setCurrPost] = useState(null);
  const [comment, setComment] = useState("");
  const [showPostDots, setShowPostDots] = useState(false);

  useEffect(() => {
    setPosts(props.post || []);
  }, [props.post]);

  const submitComment = async () => {
    try {
      const res = await axios.patch(
        `/api/v1/post/${currPost._id}/comment`,
        { comment },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );
      addNotification("Comment Added", "success");
      setPosts(
        posts.map((post) =>
          post._id === currPost._id ? { ...post, comments: res.data.post.comments } : post
        )
      );
      setShowComments(false);
      setComment("");
    } catch (error) {
      addNotification("Failed to add comment", "error");
    }
  };

  const deletePost = async (id) => {
    try {
      const res = await axios.delete(`/api/v1/post/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res.data.message, "success");
      setShowPostDots(false);
      setCurrPost(null);
      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      addNotification("Failed to delete post", "error");
    }
  };

  const togglePrivate = async (id) => {
    try {
      const res = await axios.patch(`/api/v1/post/${id}/privacy`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res.data.message, "success");
      setShowPostDots(false);
      setCurrPost(null);
      setPosts(
        posts.map((post) =>
          post._id === id ? { ...post, isPublic: res.data.post.isPublic } : post
        )
      );
    } catch (error) {
      addNotification("Failed to toggle privacy", "error");
    }
  };

  const toggleLike = async (id) => {
    try {
      const res = await axios.patch(`/api/v1/post/${id}/like`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      new Audio(likeSound).play();
      setPosts(
        posts.map((post) =>
          post._id === id ? { ...post, likes: res.data.likes, likedUsers: res.data.likedUsers } : post
        )
      );
    } catch (error) {
      addNotification("Failed to like post", "error");
    }
  };

  const toggleFollow = async (id) => {
    try {
      const res = await axios.patch(`/api/v1/user/follow/${id}`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res.data.message, "success");
    } catch (error) {
      addNotification("Error in follow!", "error");
    }
  };



  return (
    <section className="bg-gray-200 my-3 py-3 ">
      {Array.isArray(posts) && posts.length > 0
        ? posts.map((post, i) => (
          <div key={i} className="bg-white my-3 py-3 rounded-lg shadow-lg">
            <div className="flex items-center p-3 gap-5 relative border-b-zinc-400 border-b">
              <img
                src={
                  post.userId.profilePic ||
                  "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"
                }
                onClick={() => navigate(`/userprofile/${post.userId._id}`)}
                className="border-[1.5px] rounded-full size-12 object-cover bg-amber-300 "
                alt="user"
              />
              <div className="bg-white w-full ">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h1 className="font-bold text-xs md:text-sm">
                      {post.userId.fullName || "Unknown User"}
                    </h1>
                    {post.userId.isVerified ? (
                      <span className="text-blue-500">
                        <VscVerified />
                      </span>
                    ) : (
                      ""
                    )}

                    {post.feeling && (
                      <p className="text-xs md:text-sm">
                        is feeling{" "}
                        <span className="text-xs md:text-sm text-blue-600 font-semibold">
                          {post.feeling}
                        </span>
                      </p>
                    )}

                    {post.location && (
                      <p className="text-xs md:text-sm">
                        at{" "}
                        <span className="text-xs md:text-sm text-blue-600 font-semibold">
                          {post.location}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <h1 className="mt-1 text-xs text-gray-500">
                  {new Date(post.createdAt).toLocaleString() ||
                    "Unknown Time"}
                </h1>
              </div>

              {post?.userId?._id?.toString() !== user._id?.toString() && (
                <button
                  onClick={() => toggleFollow(post?.userId?._id)}
                  className="btn-basic-blue"
                >
                  {post?.userId?.followers?.some(
                    (f) => f.toString() === user._id.toString()
                  )
                    ? "Unfollow"
                    : "Follow"}
                </button>
              )}

              {post?.userId?._id?.toString() === user._id?.toString() && (
                <button
                  onClick={() => {
                    setCurrPost(post);
                    setShowPostDots(!showPostDots);
                  }}
                  className="py-1 rounded-lg px-3 font-extrabold"
                >
                  ...
                </button>
              )}

              {showPostDots &&
                post?.userId == user._id &&
                post?._id?.toString() === currPost?._id?.toString() && (
                  <div className="flex flex-col w-36 absolute top-10 right-1/5 bg-white border border-gray-300 rounded-lg shadow-lg z-10 overflow-hidden">
                    <button
                      onClick={() => deletePost(post._id)}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-red-600"
                    >
                      <FiTrash2 className="text-lg" />
                      Delete
                    </button>
                    <button
                      onClick={() => togglePrivate(post._id)}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                    >
                      {post.isPublic ? (
                        <span className="flex items-center gap-1">
                          <MdPublic className="text-lg" />
                          Public
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <FiLock className="text-lg" />
                          Private
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => navigate(`/editpost/${post._id}`)}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                    >
                      <FiEdit3 className="text-lg" />
                      Edit
                    </button>
                  </div>
                )}
            </div>

            <div>
              {post.content && (
                <p
                  style={{ backgroundColor: post.backgroundColor }}
                  readOnly
                  className={`outline-none w-full bg-gray-400 p-3 ${post.backgroundColor !== "#ffffff"
                    ? "text-white"
                    : "text-black"
                    }`}
                >
                  {post.content}
                </p>
              )}
              {post.mediaUrl && (
                <div className="flex flex-col items-center justify-center border-b border-zinc-400 ">
                  <h1 className="p-2 border-b border-zinc-400">
                    {post.caption || ""}
                  </h1>
                  <img
                    className=" h-screen align-middle py-1"
                    src={post.mediaUrl || "#"}
                    alt="post"
                  />
                </div>
              )}
            </div>

            <div className="bg-gray-200 p-2 font-black">
              <h1>{post?.likedUsers.length > 0 && post?.likes + " Likes"}</h1>
              <h1>
                {post?.comments?.length > 0 &&
                  " & " + post?.comments?.length + " comments"}
              </h1>
            </div>
            <div className="flex justify-around items-center text-xl mt-2.5 px-3">
              <div className="text-2xl">
                <button onClick={() => toggleLike(post._id)}>
                  <AiOutlineLike />
                </button>
              </div>

              <div
                onClick={() => {
                  setCurrPost(post), setShowComments(!showComments);
                }}
                className="text-2xl"
              >
                <button>
                  <FaRegCommentDots />
                </button>
              </div>

              <div className="text-2xl">
                <a
                  href={post.mediaUrl}
                  download="my-image.jpg"
                  target="blank"
                  className=""
                >
                  <CiSaveDown1 />
                </a>
              </div>
            </div>
            {showComments && post._id == currPost._id && (
              <div className="mt-2 border-t border-zinc-600 p-3  h-full bg-white">
                <section className="relative">
                  <span
                    onClick={() => setShowComments(false)}
                    className="absolute right-4 text-2xl"
                  >
                    <IoIosArrowDropup />
                  </span>
                  <h1 className="p-2 font-[techno] font-bold text-2xl">
                    All Comments{" "}
                  </h1>
                  <div className="p-3 flex flex-col gap-1.5">
                    {currPost?.comments?.map((text, i) => (
                      <div
                        key={i}
                        className="pl-3 flex items-center bg-gray-200 gap-3 h-16 rounded-lg"
                      >
                        <img
                          src={text.user.profilePic}
                          className="size-12"
                          onClick={() =>
                            navigate(`/userprofile/${text?.user?._id}`)
                          }
                        />

                        <div>
                          <div className="flex items-center gap-1.5">
                            <h1 className="font-black">
                              {text?.user?.fullName}
                            </h1>
                            <h1>
                              {text?.user?.isVerified ? (
                                <span className="text-blue-800">
                                  <VscVerified />
                                </span>
                              ) : (
                                ""
                              )}
                            </h1>
                          </div>
                          <h1>{text.comment}</h1>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 flex bottom-0  gap-2 w-full">
                    <input
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      type="text"
                      placeholder="typing???"
                      className="w-[80%] p-3 outline-none focus:ring-2 rounded-lg focus:ring-blue-600"
                    />
                    <button
                      onClick={submitComment}
                      className="w-[20%] bg-blue-600 text-white font-black px-2 py-1 rounded-lg"
                    >
                      Send
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>
        ))
        : "No Posts Yet!"}
    </section>
  );
}
