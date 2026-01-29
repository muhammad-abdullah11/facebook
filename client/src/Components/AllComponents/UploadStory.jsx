import axios from "axios";
import { useState } from "react";
import { MdOutlineCloudUpload } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function UploadStory() {
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!selected.type.startsWith("video/")) {
      addNotification("Please upload a video file.", "error");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleCancel = () => {
    setFile(null);
    setPreview(null);
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("story", file);

    try {

      await axios.post("/api/v1/story/", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification("Story uploaded successfully!", "success");
      navigate("/"); // redirect after upload
    } catch (error) {
      addNotification("Error uploading story:", "error");
    }

  };


  return (
    <div className="border border-gray-300 shadow-lg rounded-md p-4 bg-white max-w-lg mx-auto">
      <h2 className="text-lg font-semibold mb-4">Upload Story</h2>

      {/* File select (only show if no preview yet) */}
      {!file && (
        <div className="flex flex-col items-center justify-center my-6 text-gray-600">
          <span className="text-5xl mb-2">
            <MdOutlineCloudUpload />
          </span>
          <label className="px-4 py-2 bg-blue-900 text-white rounded cursor-pointer shadow">
            Select Video
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      )}

      {/* Video Preview */}
      {file && preview && (
        <div className="flex items-center justify-center my-6">
          <video
            src={preview}
            autoPlay
            controls
            muted
            className="rounded shadow max-h-[400px] w-auto"
          />
        </div>
      )}

      {/* Footer Buttons (always visible) */}
      <div className="flex justify-between mt-6 p-4 border-t">
        <button
          onClick={handleCancel}
          className="px-4 py-2 border rounded text-sm"
        >
          Cancel
        </button>
        <button
          onClick={handleUpload}
          disabled={!file}
          className={`px-4 py-2 rounded shadow text-sm ${file
            ? "bg-blue-900 text-white"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
        >
          Upload
        </button>
      </div>
    </div>
  );
}
