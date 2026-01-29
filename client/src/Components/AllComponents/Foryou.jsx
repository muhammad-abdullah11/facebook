import React, { useState, useEffect } from 'react'
import Reels from '../Common/Reels'
import axios from 'axios'
import { useNotification } from "../contexts/NotificationContext";

function Foryou() {
  const { addNotification } = useNotification();
  const [reels, setReels] = useState([]);

  const fetchUserReels = async () => {
    try {
      const res = await axios.get("/api/v1/reel/feed", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setReels(res.data.reels.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      addNotification("Error in fetching Reels", "error");
    }
  }

  useEffect(() => {
    fetchUserReels();
  }, [])
  return (
    <div>
      <Reels reel={reels} />
    </div>
  )
}


export default Foryou
