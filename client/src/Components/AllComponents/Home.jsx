import React, { useState, useEffect } from 'react'
import demoProfilePic from "../../assets/Images/ProfilePic.png"

import { CiImageOn } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import { IoIosArrowDropdown } from "react-icons/io";
import { IoIosArrowDropup } from "react-icons/io";

import UserPosts from '../Common/UserPosts';
import { AuthContexts } from '../contexts/AuthContext';
import axios from 'axios';
import Stories from './Stories';
import { useNotification } from "../contexts/NotificationContext";

function Home() {

  const navigate = useNavigate();
  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const [posts, setPosts] = useState([]);
  const [showStories, setShowStories] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchUserPost = async () => {
    try {
      const res = await axios.get("/api/v1/post/feed", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setPosts(res.data.posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      addNotification("Error fetching posts", "error");
    }
  }

  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("/api/v1/user/", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setUsers(res.data.users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      addNotification("Error fetching users", "error");
    }
  }




  useEffect(() => {
    fetchUserPost();
    fetchAllUsers();
  }, [])

  return (
    <section className='md:flex w-full bg-gray-100 pt-3'>


      <section className='md:w-2/3 mx-auto p-3'>

        <section className='flex items-center justify-around mb-2  pb-2 border-b-1 border-b-zinc-500'>
          <div><img src={user.profilePic} onClick={() => navigate("/myprofile")} className='size-12 rounded-full' /></div>
          <div><input onClick={() => navigate("/createpost")} readOnly type='text' placeholder='What`s on your mind?' className='outline-1 rounded-2xl p-2' /></div>
          <div onClick={() => navigate("/uploadpost")} className='text-4xl'><CiImageOn /></div>
        </section>


        <section className=''>
          {!showStories ?

            <div onClick={() => setShowStories(true)} className='flex font-bold gap-2'>
              <span className='text-2xl'><IoIosArrowDropdown /></span>
              <h1>Show Stories</h1>
            </div>
            :
            <div onClick={() => setShowStories(false)} className='flex font-bold gap-2'>
              <span className='text-2xl'><IoIosArrowDropup /></span>
              <h1>Hide Stories</h1>
            </div>

          }
          {showStories && (
            <div className='flex gap-3 ml-2 overflow-x-scroll'>
              <div className='mt-10 border-1 w-32 h-52 rounded-2xl flex flex-col items-center relative'>
                <div className='w-32 h-32'><img src={user.profilePic} className='object-cover w-28 h-32 rounded-t-2xl' /></div>
                <button onClick={() => navigate("/uploadstory")} className="text-4xl pb-1.5 bg-blue-700 rounded-full w-10 h-10 absolute top-1/2 text-white font-bold flex items-center justify-center"> + </button>
                <h1 className='font-black absolute bottom-2'>Create Story</h1>
              </div>

              <Stories />
            </div>
          )}
        </section>

        <UserPosts post={posts} />


      </section>

      <section className='hidden md:w-1/3 md:flex flex-col'>
        <h1 className='font-black text-xl'>All Users</h1>
        {users.length > 0 ? users.map((userr, i) => (
          <div key={i} className='mb-1 bg-gray-200 p-2  flex items-center  gap-1.5' onClick={() => navigate(`/userprofile/${userr._id}`)}>
            <img src={userr.profilePic || demoProfilePic} className='rounded-2xl size-16' />
            <div>
              <h1 className='font-bold'>{userr.fullName}{userr._id == user._id ? " (Me)" : ""}</h1>

              <h1>Total Followers: <span className='font-black'>
                {userr.followers?.length}
              </span>
              </h1>
            </div>
          </div>

        ))
          : "No Users"}

      </section>

    </section>
  )
}

export default Home
