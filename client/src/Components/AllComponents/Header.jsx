import React, { useState ,useEffect} from 'react'
import { Link } from 'react-router-dom'

import { IoHomeOutline } from "react-icons/io5";
import { BsCameraReels } from "react-icons/bs";
import { CiShoppingCart } from "react-icons/ci";
import { IoMdNotificationsOutline } from "react-icons/io";
import { AiOutlineProfile } from "react-icons/ai";

function Header() {

const [currTab, setCurrTab] = useState(() => {
    return localStorage.getItem("currTab");
  });

  useEffect(() => {
    localStorage.setItem("currTab", currTab);
  }, [currTab]);

  return (
    <section>
      <div className='flex justify-around text-2xl my-2 pb-2 border-b-1 border-b-zinc-500'>
        <Link 
          onClick={() => setCurrTab("home")} 
          className={`p-2 ${currTab === "home" ? "bg-blue-700 text-white rounded-lg" : ""}`} 
          to="/"
        >
          <IoHomeOutline />
        </Link>

        <Link 
          onClick={() => setCurrTab("reels")} 
          className={`p-2 ${currTab === "reels" ? "bg-blue-700 text-white rounded-lg" : ""}`}  
          to="/foryou"
        >
          <BsCameraReels />
        </Link>  

        <Link 
          onClick={() => setCurrTab("marketplace")} 
          className={`p-2 ${currTab === "marketplace" ? "bg-blue-700 text-white rounded-lg" : ""}`}  
          to="/marketplace"
        >
          <CiShoppingCart />
        </Link>  

        <Link 
          onClick={() => setCurrTab("notification")} 
          className={`p-2 ${currTab === "notification" ? "bg-blue-700 text-white rounded-lg" : ""}`}  
          to="/notification"
        >
          <IoMdNotificationsOutline />
        </Link>  

        <Link 
          onClick={() => setCurrTab("profile")} 
          className={`p-2 ${currTab === "profile" ? "bg-blue-700 text-white rounded-lg" : ""}`}  
          to="/profile"
        >
          <AiOutlineProfile />
        </Link>  
      </div>
    </section>
  )
}

export default Header
