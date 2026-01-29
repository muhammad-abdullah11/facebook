import React, { useState } from "react";
import bgMetaVerify from "../../assets/Images/bg-meta-verify.webp";

import { AuthContexts } from "../contexts/AuthContext";
import axios from "axios";

import { IoIosArrowDropdown } from "react-icons/io";
import { LiaUserFriendsSolid } from "react-icons/lia";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { BsCameraReels } from "react-icons/bs";
import { FaMeta } from "react-icons/fa6";
import { VscVerified } from "react-icons/vsc";
import { AiFillProduct } from "react-icons/ai";

import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

function Profile() {
  const { addNotification } = useNotification();

  const [getOtp, setGetOtp] = useState(false);
  const [OtpConfirm, setOtpConfirm] = useState(false);
  const [otp, setOtp] = useState("")
  const { user, logout } = AuthContexts();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);


  const getOTPFunc = async () => {
    try {
      const res = await axios.get("/api/v1/user/verify/otp", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      addNotification(res?.data?.message, "info");
      setGetOtp(false);
      setOtpConfirm(true)
    } catch (error) {
      addNotification("OTP Error", "error");
      console.error(error.message)
    }
  }


  const setOTPFunc = async () => {
    try {
      const res = await axios.post("/api/v1/user/verify/badge", { otp }, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      addNotification(res?.data?.message || "Verification successful!", "success");
      setOtpConfirm(false);
    } catch (error) {
      addNotification(error?.response?.data?.message || "OTP Verification failed", "error");
    }
  };




  const handleLogout = async () => {
    try {
      setLoading(true);
      const result = await logout();
      addNotification("Logged out successfully", "success");
      if (!result.success) {
        addNotification("Logout failed:", "error");
      }
    } catch (error) {
      addNotification("Logout error:", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-3">

      <section className="border-2 h-20 rounded-2xl flex justify-between p-3 items-center">
        <div className="flex items-center gap-2.5">
          <img
            src={user?.profilePic || "#"}
            alt={user?.fullName}
            className="size-16 rounded-full bg-amber-100"
          />
          <h1 className="font-bold">{user?.fullName || "Username"}</h1>
          {user?.isVerified ? <span className="text-blue-500"><VscVerified /></span> : ""}
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate("/myprofile")} className="text-3xl">
            <IoIosArrowDropdown />
          </button>
        </div>
      </section>

      <section className="mt-3 justify-around flex flex-wrap gap-2">
        <div className="pl-3 border-2 h-20 w-[48%] rounded-2xl p-2">
          <span className="text-3xl text-blue-800 font-bold">
            <LiaUserFriendsSolid />
          </span>
          <h1 className="font-bold text-2xl">Friends</h1>
        </div>

        <div className="pl-3 border-2 h-20 w-[48%] rounded-2xl p-2" onClick={() => navigate("/addproduct")}>
          <span className="text-3xl text-blue-800 font-bold">
            <AiFillProduct />
          </span>
          <h1 className="font-bold text-2xl">Add Product</h1>
        </div>

        <div className="pl-3 border-2 h-20 w-[48%] rounded-2xl p-2" onClick={() => navigate("/myproducts")}>
          <span className="text-3xl text-blue-800 font-bold">
            <FaMoneyBill1Wave />
          </span>
          <h1 className="font-bold text-2xl">My Products</h1>
        </div>

        <div className="pl-3 border-2 h-20 w-[48%] rounded-2xl p-2" onClick={() => navigate("/foryou")}>
          <span className="text-3xl text-blue-800 font-bold">
            <BsCameraReels />
          </span>
          <h1 className="font-bold text-2xl">Reels</h1>
        </div>

      </section>

      {!user?.isVerified && (
        <section>
          <div
            onClick={() => setGetOtp(true)}
            className=" mt-3 pl-3 text-white border-2 h-48 w-[68%] rounded-2xl bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: `url(${bgMetaVerify})` }}
          >
            <div className=" flex flex-col gap-2 p-3">
              <span className="text-3xl text-white font-bold flex flex-col items-center">
                <FaMeta className="mr-2" /> Meta Verified
              </span>
              <p className=""> Build trust with a verified badge. </p>
            </div>
          </div>
        </section>
      )}

      <section onClick={handleLogout} className="w-full bg-gray-400 h-12 rounded-lg my-3 flex items-center justify-center" >
        <button type="button" onClick={handleLogout} className="font-medium w-full h-full" > Logout </button>
      </section>



      {OtpConfirm && (
        <section className='absolute h-40 w-68 top-1/2 left-1/2 -translate-1/2 bg-white p-2 rounded-2xl shadow-2xl'>
          <h1 className="font-bold">Enter OTP that is send to your email</h1>
          <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} className="p-1 m-1 outline-1 outline-zinc-600 rounded-lg " placeholder="OTP?" />
          <div className="space-x-3 flex items-center justify-center m-2">
            <button onClick={() => setOtpConfirm(false)} className="bg-gray-600  p-2 rounded-lg  text-white font-black">cancel</button>
            <button onClick={() => setOTPFunc()} className="bg-blue-800  p-2 rounded-lg text-white font-black">Get OTP</button>
          </div>

        </section>
      )}

      {getOtp && (
        <section className='absolute h-40 w-96 top-1/2 left-1/2 -translate-1/2 bg-white p-2 rounded-2xl shadow-2xl'>
          <h1 className="font-semibold p-2">Click on the <span className="text-blue-600 font-bold">Get OTP</span> button to get OTP on your gmail for get META Verified Badge</h1>
          <div className="space-x-3 flex items-center justify-center m-2">
            <button onClick={() => setGetOtp(false)} className="bg-gray-600  p-2 rounded-lg text-xl text-white font-black">cancel</button>
            <button onClick={() => getOTPFunc()} className="bg-blue-800  p-2 rounded-lg text-xl text-white font-black">Get OTP</button>
          </div>
        </section>
      )}


    </section>
  );
}

export default Profile;

