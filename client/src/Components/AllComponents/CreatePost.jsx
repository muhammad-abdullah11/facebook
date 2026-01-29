import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { FaArrowCircleDown, FaArrowLeft } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { AiOutlineBgColors } from "react-icons/ai";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

import { AuthContexts } from '../contexts/AuthContext';
import { useNotification } from "../contexts/NotificationContext";

import axios from 'axios';


function CreatePost() {

  const { addNotification } = useNotification();
  const feelings = [
    { label: "Happy", emoji: "😊", value: "Happy" },
    { label: "Sad", emoji: "😢", value: "Sad" },
    { label: "Excited", emoji: "🤩", value: "Excited" },
    { label: "Angry", emoji: "😡", value: "Angry" },
    { label: "Love", emoji: "😍", value: "Love" },
  ];

  const [postForm, setPostForm] = useState({
    content: "",
    backgroundColor: "",
    feeling: "",
    location: ""
  })
  const [card, setCard] = useState("");

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setPostForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const submitPost = async (e) => {
    e.preventDefault();
    if (postForm.content.length < 1) {
      return alert("Content is required!")
    }
    try {
      await axios.post("/api/v1/post/", postForm, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Post Created!", "success");
      setPostForm({
        content: "",
        backgroundColor: "",
        feeling: "",
        location: ""
      })
      setTimeout(() => {
        window.location.href = "/"
      }, 1000);
    } catch (error) {
      alert("failed")
    }
  }

  const navigate = useNavigate();

  const { user } = AuthContexts();
  return (
    <section className="max-w-xl mx-auto min-h-screen bg-white md:shadow-2xl md:my-10 md:rounded-3xl overflow-hidden pb-10">
      <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-white/80 backdrop-blur-md z-20">
        <button
          onClick={() => navigate("/")}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <FaArrowLeft className="text-xl text-gray-700" />
        </button>
        <h1 className="font-bold text-xl text-gray-800">Create Post</h1>
        <button
          onClick={submitPost}
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-md active:scale-95 disabled:opacity-50"
          disabled={postForm.content.length < 1}
        >
          Post
        </button>
      </div>

      <div className="px-6 py-4">
        <div className="flex items-center gap-4 mb-6">
          <img
            className="rounded-full w-14 h-14 object-cover ring-2 ring-blue-500 ring-offset-2"
            src={user.profilePic}
            alt={user.fullName}
          />
          <div className="flex flex-col">
            <h1 className="font-bold text-lg text-gray-900">{user.fullName}</h1>
            <p className="text-sm text-gray-500">
              {postForm.feeling.length > 2 && (
                <> is feeling <span className="font-semibold text-blue-600">{postForm.feeling}</span> </>
              )}
              {postForm.location.length > 2 && (
                <> at <span className="font-semibold text-blue-600">{postForm.location}</span> </>
              )}
              {!postForm.feeling && !postForm.location && "Public"}
            </p>
          </div>
        </div>

        <textarea
          name="content"
          value={postForm.content}
          onChange={onChangeHandler}
          style={{
            backgroundColor: postForm.backgroundColor || "transparent",
            color: postForm.backgroundColor && postForm.backgroundColor !== "#ffffff" ? "white" : "black"
          }}
          className={`w-full p-4 text-2xl outline-none min-h-[250px] resize-none rounded-2xl transition-all duration-300 ${!postForm.backgroundColor ? 'bg-gray-50' : 'shadow-inner'}`}
          placeholder="What's on your mind?"
          rows="8"
        ></textarea>
      </div>

      <section className="px-6 space-y-4">

        <AnimatePresence>
          {card === "feeling" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-gray-50 rounded-2xl p-4 border border-blue-100 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-700">How are you feeling?</h3>
                <button onClick={() => setCard("")}><FaArrowCircleDown className="text-gray-400 hover:text-gray-600 text-xl" /></button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {feelings.map((f, i) => (
                  <button
                    key={i}
                    onClick={() => (setPostForm((prev) => ({ ...prev, feeling: f.label }), setCard("")))}
                    className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all font-medium text-gray-700"
                  >
                    <span>{f.emoji}</span> {f.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {card === "bg" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-gray-50 rounded-2xl p-4 border border-blue-100 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-700">Pick a background color</h3>
                <button onClick={() => setCard("")}><FaArrowCircleDown className="text-gray-400 hover:text-gray-600 text-xl" /></button>
              </div>
              <div className="flex items-center gap-4">
                <input
                  name="backgroundColor"
                  type="color"
                  value={postForm.backgroundColor || "#ffffff"}
                  onChange={onChangeHandler}
                  className="w-16 h-16 rounded-full cursor-pointer border-4 border-white shadow-md overflow-hidden"
                />
                <span className="text-gray-600 font-medium">Selected: {postForm.backgroundColor || "Default"}</span>
                <button
                  onClick={() => setPostForm(prev => ({ ...prev, backgroundColor: "" }))}
                  className="ml-auto text-sm text-red-500 font-semibold hover:underline"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          )}

          {card === "location" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-gray-50 rounded-2xl p-4 border border-blue-100 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-700">Where are you?</h3>
                <button onClick={() => setCard("")}><FaArrowCircleDown className="text-gray-400 hover:text-gray-600 text-xl" /></button>
              </div>
              <div className="relative">
                <CiLocationOn className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-blue-500" />
                <input
                  name="location"
                  type="text"
                  value={postForm.location}
                  onChange={onChangeHandler}
                  placeholder="Where are you right now?"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2 pt-4">
          <button
            onClick={() => setCard(card === "feeling" ? "" : "feeling")}
            className="flex items-center gap-4 w-full p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
          >
            <span className="p-2 bg-yellow-100 text-yellow-600 rounded-lg group-hover:scale-110 transition-transform"><MdOutlineEmojiEmotions className="text-2xl" /></span>
            <span className="font-bold text-gray-700">Feeling / Activity</span>
            <span className="ml-auto text-gray-400"><FaArrowCircleDown className={`transition-transform duration-300 ${card === "feeling" ? 'rotate-180' : ''}`} /></span>
          </button>

          <button
            onClick={() => setCard(card === "bg" ? "" : "bg")}
            className="flex items-center gap-4 w-full p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
          >
            <span className="p-2 bg-purple-100 text-purple-600 rounded-lg group-hover:scale-110 transition-transform"><AiOutlineBgColors className="text-2xl" /></span>
            <span className="font-bold text-gray-700">Background Color</span>
            <span className="ml-auto text-gray-400"><FaArrowCircleDown className={`transition-transform duration-300 ${card === "bg" ? 'rotate-180' : ''}`} /></span>
          </button>

          <button
            onClick={() => setCard(card === "location" ? "" : "location")}
            className="flex items-center gap-4 w-full p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
          >
            <span className="p-2 bg-red-100 text-red-600 rounded-lg group-hover:scale-110 transition-transform"><CiLocationOn className="text-2xl" /></span>
            <span className="font-bold text-gray-700">Check In</span>
            <span className="ml-auto text-gray-400"><FaArrowCircleDown className={`transition-transform duration-300 ${card === "location" ? 'rotate-180' : ''}`} /></span>
          </button>
        </div>
      </section>
    </section>
  )
}

export default CreatePost
