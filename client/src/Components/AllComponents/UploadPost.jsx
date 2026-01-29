import { useState } from "react";
//react-icons
import { MdOutlineCloudUpload } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { AiOutlineBgColors } from "react-icons/ai";
import { CiLocationOn } from "react-icons/ci";
import { FaArrowCircleDown, FaArrowLeft } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa";

//auth-context
import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

//axios
import axios from "axios";

export default function UploadPost() {
  const navigate = useNavigate();
  const { user } = AuthContexts();
  const { addNotification } = useNotification();
  const [card, setCard] = useState("");
  const [feeling, setFeeling] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [postForm, setPostForm] = useState({
    file: null,
    caption: ""
  });

  const feelings = [
    { label: "Happy", emoji: "😊", value: "Happy" },
    { label: "Sad", emoji: "😢", value: "Sad" },
    { label: "Excited", emoji: "🤩", value: "Excited" },
    { label: "Angry", emoji: "😡", value: "Angry" },
    { label: "Love", emoji: "😍", value: "Love" },
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setPostForm(prev => ({
        ...prev,
        file: selectedFile
      }));
      setError("");
    } else {
      setError("Please select a valid image file");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      setPostForm(prev => ({
        ...prev,
        file: droppedFile
      }));
      setError("");
    } else {
      setError("Please drop a valid image file");
    }
  };

  const handleCaptionChange = (e) => {
    setPostForm(prev => ({
      ...prev,
      caption: e.target.value
    }));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleRemoveFile = () => {
    setPostForm(prev => ({
      ...prev,
      file: null
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!postForm.file) {
      setError("Please select an image to upload");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("post", postForm.file);
      formData.append("caption", postForm.caption);
      formData.append("location", location);
      formData.append("feeling", feeling);

      console.log('File details:', {
        name: postForm.file.name,
        type: postForm.file.type,
        size: postForm.file.size
      });

      const res = await axios.post(
        "/api/v1/post/upload",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
            "Accept": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );



      if (res.data) {
        addNotification("Post uploaded successfully!", "success");
        navigate("/");
      }
    } catch (error) {
      addNotification("Error uploading post:", "error");
      const errorMessage = error?.response?.data?.message || "Upload failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };



  return (
    <>
      <form encType="multipart/form-data" onSubmit={handleSubmit} className="border border-gray-300 shadow-lg rounded-md p-4 bg-white max-w-lg mx-auto">
        <h2 className="text-lg font-semibold mb-4">Create New Post</h2>

        {error && (
          <div className="mb-4 text-red-500 text-center bg-red-50 py-2 rounded">
            {error}
          </div>
        )}
        <p>
          <h1 className=" bg-gray-200 m-1 p-4">
            <span className="font-bold text-xl">
              {user.fullName}
            </span>
            {feeling.length > 2 && (<> is feeling <span className="font-bold italic font-serif">{feeling}</span> </>)}
            {location.length > 2 && (<> {" "}at <span className="font-semibold italic font-serif">{location}</span> </>)}
          </h1>
        </p>

        {!postForm.file ? (
          <div
            className="border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center h-48 text-gray-500 hover:border-blue-500 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <span className="text-5xl">
              <MdOutlineCloudUpload />
            </span>
            <p className="font-medium">Drop image here</p>
            <p className="text-sm">
              or click "Select Image" below
            </p>
          </div>
        ) : (
          <div className="relative">
            <button
              type="button"
              onClick={handleRemoveFile}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
            >
              <IoMdClose className="text-xl" />
            </button>
            <img
              src={URL.createObjectURL(postForm.file)}
              alt="Preview"
              className="w-full rounded-md"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </div>
        )}

        <div className="flex justify-center my-4">
          <label className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer shadow hover:bg-blue-700 transition-colors">
            Select Image
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </label>
        </div>

        <div className="mb-4">
          <textarea
            rows="3"
            placeholder="Write a caption..."
            value={postForm.caption}
            onChange={handleCaptionChange}
            className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {postForm.file && (
          <div className="mb-4 text-sm text-gray-500 flex justify-between bg-gray-50 p-2 rounded">
            <span>{postForm.file.name}</span>
            <span>{(postForm.file.size / (1024 * 1024)).toFixed(2)} MB</span>
          </div>
        )}

        <div className="flex justify-between mt-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 border rounded text-sm"
          >
            Close
          </button>
          <button
            type="submit"
            disabled={loading || !postForm.file}
            className={`px-4 py-2 rounded text-sm ${loading || !postForm.file
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
              } transition-colors`}
          >
            {loading ? 'Uploading...' : 'Share Post'}
          </button>
        </div>

      </form>


      <section className='p-3'>

        {card == "feeling" && (
          <div className='flex flex-col shadow-2xl font-bold font-[ui-system] p-3 relative border-2 border-dashed'>
            <h1 className='font-bold text-2xl'>Feeling</h1><span onClick={() => setCard("")} className='absolute right-3.5 text-2xl'><FaArrowCircleDown /></span>
            {feelings.map((f, i) => (
              <span name="feeling" value={feeling} onClick={() => (setFeeling(f.label), setCard(""))} key={i}>{f.label + f.emoji}</span>
            ))}
          </div>
        )}
        <div className='flex items-center gap-3 text-xl p-2 border-b-zinc-900 border-b' >
          <span className='text-blue-800'><MdOutlineEmojiEmotions /></span>
          <h1 onClick={() => setCard("feeling")} className='font-bold'>Feeling</h1>
        </div>


        {card == "location" && (
          <div className='shadow-2xl border-2 border-dashed p-3 h-28 relative' onMouseLeave={() => setCard("")}>
            <h1 className='font-bold text-2xl'>Location</h1><span onClick={() => setCard("")} className='absolute right-3.5 text-2xl'><FaArrowCircleDown /></span>
            <input name='location' type='text' value={location} onChange={(e) => setLocation(e.target.value)} placeholder='Location?' />
          </div>
        )}

        <div className='flex items-center gap-3 text-xl p-2 border-b-zinc-900 border-b' >
          <span className='text-blue-800'><CiLocationOn /></span>
          <h1 onClick={() => setCard("location")} className='font-bold'>Location</h1>
        </div>


      </section>

    </>
  );
}
