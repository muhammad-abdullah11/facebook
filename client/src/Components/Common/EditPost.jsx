import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useNotification } from "../contexts/NotificationContext";

function EditPost() {
  const { addNotification } = useNotification();

  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [postType, setPostType] = useState(null);

  const feelings = [
    { label: "Happy", emoji: "😊", value: "Happy" },
    { label: "Sad", emoji: "😢", value: "Sad" },
    { label: "Excited", emoji: "🤩", value: "Excited" },
    { label: "Angry", emoji: "😡", value: "Angry" },
    { label: "Love", emoji: "😍", value: "Love" },
  ];

  const fetchPost = async () => {
    try {
      const res = await axios.get(`/api/v1/post/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setPost(res.data.post);
      setPostType(res.data.post.mediaUrl ? "image" : "text");
    } catch (error) {
      addNotification("Error loading post", "error");
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h1 className="font-bold p-3 text-2xl">Edit Post</h1>
      {postType === "text" && <EditTextPost post={post} feelings={feelings} />}
      {postType === "image" && (
        <EditImagePost post={post} feelings={feelings} />
      )}
    </div>
  );
}

export default EditPost;

//
// TEXT POST EDITOR
//
function EditTextPost({ post: initialPost, feelings }) {
  const { addNotification } = useNotification();
  const [post, setPost] = useState(initialPost);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      content: post.content,
      location: post.location,
      feeling: post.feeling,
      backgroundColor: post.backgroundColor,
    };

    try {
      await axios.put(`/api/v1/post/${post._id}/text`, payload, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Text post updated successfully!", "success");
    } catch (error) {
      addNotification("Failed to update post", "error");
    }
  };
  // ... rest of functional component

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-md"
    >
      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Content</label>
        <textarea
          style={{ backgroundColor: post.backgroundColor || "#ffffff" }}
          value={post.content || ""}
          onChange={(e) => setPost({ ...post, content: e.target.value })}
          placeholder="What's on your mind?"
          className="border p-2 rounded-lg w-full"
          rows={4}
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Location</label>
        <input
          type="text"
          value={post.location || ""}
          onChange={(e) => setPost({ ...post, location: e.target.value })}
          placeholder="Enter location"
          className="border p-2 rounded-lg"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Feeling</label>
        <select
          value={post.feeling || ""}
          onChange={(e) => setPost({ ...post, feeling: e.target.value })}
          className="border p-2 rounded-lg"
        >
          <option value="">Select Feeling</option>
          {feelings.map((feeling, index) => (
            <option key={index} value={feeling.value}>
              {feeling.emoji} {feeling.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Background Color</label>
        <input
          type="color"
          value={post.backgroundColor || "#ffffff"}
          onChange={(e) =>
            setPost({ ...post, backgroundColor: e.target.value })
          }
          className="w-16 h-10 cursor-pointer border rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700"
      >
        Save Changes
      </button>
    </form>
  );
}

//
// IMAGE POST EDITOR
//
function EditImagePost({ post, feelings }) {
  const { addNotification } = useNotification();
  const [caption, setCaption] = useState(post.caption || "");
  const [location, setLocation] = useState(post.location || "");
  const [feeling, setFeeling] = useState(post.feeling || "");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    if (file) formdata.append("post", file);
    formdata.append("caption", caption);
    formdata.append("location", location);
    formdata.append("feeling", feeling);

    try {
      await axios.put(`/api/v1/post/${post._id}/image`, formdata, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Image post updated successfully!", "success");
    } catch (error) {
      addNotification("Failed to update post", "error");
    }
  };



  return (
    <form
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-md"
    >
      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Current Image</label>
        <img
          src={file ? URL.createObjectURL(file) : post.mediaUrl}
          alt="Post"
          className="w-full max-h-80 object-contain rounded-lg border"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Change Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded-lg"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Caption</label>
        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Enter caption"
          className="border p-2 rounded-lg"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter location"
          className="border p-2 rounded-lg"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Feeling</label>
        <select
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="">Select Feeling</option>
          {feelings.map((feeling, index) => (
            <option key={index} value={feeling.value}>
              {feeling.emoji} {feeling.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700"
      >
        Save Changes
      </button>
    </form>
  );
}
