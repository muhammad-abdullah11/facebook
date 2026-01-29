import { useState } from "react";

//react-icons
import { useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";

//auth-context
import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

//axios
import axios from "axios";

export default function UploadReel() {
  const navigate = useNavigate();
  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [postForm, setPostForm] = useState({
    file: null,
    caption: ""
  });


  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith("video/")) {
      setPostForm(prev => ({
        ...prev,
        file: selectedFile
      }));
      setError("");
    } else {
      setError("Please select a valid video file");
    }
  };


  const handleCaptionChange = (e) => {
    setPostForm(prev => ({
      ...prev,
      caption: e.target.value
    }));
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
      setError("Please select an video to upload");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("reel", postForm.file);
      formData.append("caption", postForm.caption);

      console.log('File details:', {
        name: postForm.file.name,
        type: postForm.file.type,
        size: postForm.file.size
      });

      const res = await axios.post(
        "/api/v1/reel/",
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
        addNotification("Reel uploaded successfully!", "success");
        navigate("/");
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Reel upload failed";
      addNotification(errorMessage, "error");
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };



  return (
    <>
      <form encType="multipart/form-data" onSubmit={handleSubmit} className="border border-gray-300 shadow-lg rounded-md p-4 bg-white max-w-lg mx-auto">
        <h2 className="text-lg font-semibold mb-4">Create New Reel</h2>

        {error && (
          <div className="mb-4 text-red-500 text-center bg-red-50 py-2 rounded">
            {error}
          </div>
        )}
        <div className="flex items-center mb-4">
          <h1 className=" bg-gray-200 m-1 p-4">
            <span className="font-bold text-xl">
              {user.fullName}
            </span>
          </h1>
        </div>

        {!postForm.file ? (
          <div
            className=""
          >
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
            <video
              src={URL.createObjectURL(postForm.file)}
              alt="Preview"
              className="w-full rounded-md"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
              controls

            />
          </div>
        )}

        <div className="flex justify-center my-4">
          <label className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer shadow hover:bg-blue-700 transition-colors">
            Select video
            <input
              type="file"
              onChange={handleFileChange}
              accept="video/*"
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



    </>
  );
}
