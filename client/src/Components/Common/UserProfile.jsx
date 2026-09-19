import React, { useState, useEffect, useContext } from 'react'

import { TbCategory } from "react-icons/tb";
import { TbCirclesRelation } from "react-icons/tb";
import { CiCircleChevDown } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { FaWhatsapp } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";
import { VscVerified } from "react-icons/vsc";


import UserPosts from './UserPosts';
import Reels from './Reels';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContexts } from '../contexts/AuthContext';
import { useNotification } from "../contexts/NotificationContext";

function UserProfile() {

  const { user } = AuthContexts();
  const { addNotification } = useNotification();

  const [showDetils, setShowDetails] = useState(false);
  const [currTabb, setCurrTab] = useState("posts");


  useEffect(() => {
    localStorage.setItem("currTab", currTabb);
  }, [currTabb]);

  const { id } = useParams();
  const [userr, setUser] = useState(null);
  const [reels, setReels] = useState([]);
  const [posts, setPosts] = useState([]);

  const fetchUserProfileReels = async () => {
    try {
      const res = await axios.get(`/api/v1/reel/user/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setReels(res.data.reels.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      addNotification("Error in Reels", "error");
    }
  }
  const fetchUserProfilePosts = async () => {
    try {
      const res = await axios.get(`/api/v1/post/user/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setPosts(res.data.posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      addNotification("Error in Posts", "error");
    }
  }

  const fetchUser = async () => {
    try {
      const res = await axios.get(`/api/v1/user/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setUser(res.data.user);
    } catch (error) {
      addNotification("Error in Posts", "error");
    }
  }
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
      addNotification("error in follow!", "error");
    }
  }


  useEffect(() => {
    fetchUserProfileReels();
    fetchUserProfilePosts();
    fetchUser();
  }, [id])



  return (

    <section>
      <section className=''>
        <div><img src={userr?.coverPic} className='h-52 w-full' /></div>
        <div><img src={userr?.profilePic} className='size-36 rounded-full border-2 absolute top-1/5 left-4' /></div>
        <div className='mt-10 p-3 bg-gray-300'>
          <div className='flex items-center gap-1.5'>
            <h1 className='font-bold text-3xl'>{userr?.fullName}</h1>
            <h1 className='text-blue-900 pt-1.5 text-xl'>{userr?.isVerified ? <VscVerified /> : ""}</h1>
          </div>
          <div className="flex gap-4 text-sm">
            <h1>
              {(userr?.followers?.length || 0) + " Followers"}
            </h1>
            <h1>
              {(userr?.following?.length || 0) + " Following"}
            </h1>
          </div>

          <p className='mt-1'>{userr?.bio || "No Bio Yet!"}</p>

          {user && user._id.toString() !== userr?._id.toString() ? <button onClick={() => toggleFollow(userr._id)} className='btn-basic-blue'>
            {userr?.followers?.some(f => f.toString() === user._id.toString())
              ? "Unfollow"
              : "Follow"}

          </button> : <></>}
        </div>
      </section>


      <section className='p-3 bg-gray-200'>
        <div className='flex items-center justify-around text-2xl'>
          <h1 className='text-2xl font-[cursive] font-bold'>Details</h1>
          {!showDetils ?
            <span onClick={() => setShowDetails(!showDetils)}><CiCircleChevDown /></span>
            :
            <span onClick={() => setShowDetails(!showDetils)}><RxCross2 /></span>

          }
        </div>

        {showDetils && (
          <div>



            <div className=' border-b-zinc-900 border-b p-3'>
              <h1 className='font-bold text-2xl font-[emoji]'>Category</h1>
              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><TbCategory /></span>
                <h1 className='font-bold font-[ui-rounded]'>{userr?.category || "No Category"}</h1>
              </div>
            </div>

            <div className=' border-b-zinc-900 border-b p-3'>
              <h1 className='font-bold text-2xl font-[emoji]'>Contact Info</h1>

              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><FaWhatsapp /></span>
                <h1 className='font-bold font-[ui-rounded]'>{userr?.contactInfo?.whatsapp || "No WhatsApp"}</h1>
              </div>
              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><AiFillTikTok /></span>
                <a href={`https://www.tiktok.com/@${userr?.contactInfo.tiktok}`} target='blank' className='font-bold font-[ui-rounded]'>{userr?.contactInfo.tiktok || "No TikTok"}</a>
              </div>
              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><FaInstagram /></span>
                <a href={`https://www.instagram.com/@${userr?.contactInfo.instagram}`} target="_blank" rel="noopener noreferrer" className="font-bold font-[ui-rounded]" > {userr?.contactInfo.instagram || "No Instagram"}</a>
              </div>
              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><IoLogoYoutube /></span>
                <h1 className='font-bold font-[ui-rounded]'>{userr?.contactInfo.youtube || "No YouTube"}</h1>
              </div>

            </div>

            <div className=' border-b-zinc-900 border-b p-3'>
              <h1 className='font-bold text-2xl font-[emoji]'>Relationship</h1>
              <div className='flex items-center gap-3.5 text-xl mt-1'>
                <span><TbCirclesRelation /></span>
                <h1 className='font-bold font-[ui-rounded]'>{userr?.relationship || "No Relationship"}</h1>

              </div>
            </div>
          </div>

        )}


      </section>

      <section>
        <div className="bg-gray-200 flex items-center justify-around font-bold text-2xl mt-2">
          <h1 className={`cursor-pointer px-4 py-2 rounded-lg ${currTabb === "posts" ? "bg-blue-700 text-white" : ""}`} onClick={() => setCurrTab("posts")}> Posts </h1>
          <h1 className={`cursor-pointer px-4 py-2 rounded-lg ${currTabb === "reel" ? "bg-blue-700 text-white" : ""}`} onClick={() => setCurrTab("reel")}> Reels </h1>
        </div>
        {currTabb == "posts" && <UserPosts post={posts} />}
        {currTabb == "reel" && <Reels reel={reels} />}
      </section>

    </section>
  )
}

export default UserProfile
