import {useState,useEffect} from "react"
import { useNotification } from "../contexts/NotificationContext";
import axios from "axios";

function Stories() {
  const { addNotification } = useNotification();

  const [stories, setStories] = useState([]);
  const [usersStories, setUsersStories] = useState([]);

  // Fetch logged-in user stories
  const fetchUserStory = async () => {
    try {
      const res = await axios.get("/api/v1/story/me", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setStories(res.data.stories || []);
    } catch (err) {
      addNotification( err.message || "Error fetching user stories:");
    }
  };

  // Fetch all users stories
  const fetchAllUsersStory = async () => {
    try {
      const res = await axios.get("/api/v1/story/", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setUsersStories(res.data.stories || []);
    } catch (err) {
      addNotification("Error fetching all users stories:", "error");
    }
  };


  useEffect(() => {
    fetchUserStory();
    fetchAllUsersStory();
  }, []);

  return (
    <div className="space-y-8">
      {/*  Login User Stories */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Your Stories</h2>
        <section className="flex gap-3 overflow-x-auto pb-2">
          {stories.length === 0 ? (
            <p className="text-sm text-gray-500">You have no stories yet.</p>
          ) : (
            stories.map((story, i) => (
              <div
                key={i}
                className="relative w-32 h-52 rounded-2xl overflow-hidden border-2 flex-shrink-0"
              >
                <video
                  src={story.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <img
                  src={story.userId?.profilePic}
                  alt={story.userId?.fullName}
                  className="absolute top-2 left-2 size-10 rounded-full border-2 border-white object-cover z-10"
                />
                <h1 className="absolute mt-12 left-2 font-bold text-sm text-white z-10 drop-shadow">
                  {(() => {
                    const created = new Date(story?.createdAt);
                    const now = new Date();
                    const diffMs = now - created; // difference in milliseconds
                    const diffMins = Math.floor(diffMs / (1000 * 60));
                    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

                    if (diffMins < 1) return "Just now";
                    if (diffMins < 60) return `${diffMins} min ago`;
                    if (diffHours < 24) return `${diffHours} hr ago`;
                    return `${diffDays} d ago`;
                  })()}
                </h1>

                <h1 className="absolute bottom-3.5 left-3 font-bold text-sm text-white z-10 drop-shadow">
                  {story.userId?.fullName}
                </h1>

              </div>
            ))
          )}
        </section>
      </div>

      {/* All Users Stories */}
      <div>
        <h2 className="text-lg font-semibold mb-3">All Stories</h2>
        <section className="flex gap-3 overflow-x-auto pb-2">
          {usersStories.length === 0 ? (
            <p className="text-sm text-gray-500">No stories from other users.</p>
          ) : (
            usersStories.map((story, i) => (
              <div
                key={i}
                className="relative w-32 h-52 rounded-2xl overflow-hidden border-2 flex-shrink-0"
              >
                <video
                  src={story.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <img
                  src={story.userId?.profilePic}
                  alt={story.userId?.fullName}
                  className="absolute top-2 left-2 size-10 rounded-full border-2 border-white object-cover z-10"
                />
                <h1 className="absolute mt-12 left-2 font-bold text-sm text-white z-10 drop-shadow">
                  {(() => {
                    const created = new Date(story?.createdAt);
                    const now = new Date();
                    const diffMs = now - created; // difference in milliseconds
                    const diffMins = Math.floor(diffMs / (1000 * 60));
                    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

                    if (diffMins < 1) return "Just now";
                    if (diffMins < 60) return `${diffMins} min ago`;
                    if (diffHours < 24) return `${diffHours} hr ago`;
                    return `${diffDays} d ago`;
                  })()}
                </h1>

                <h1 className="absolute bottom-3.5 left-3 font-bold text-sm text-white z-10 drop-shadow">
                  {story.userId?.fullName}
                </h1>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default Stories;
