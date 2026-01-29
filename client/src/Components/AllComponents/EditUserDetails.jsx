import React, { useState } from 'react'

import { TbCategory } from "react-icons/tb";
import { TbCirclesRelation } from "react-icons/tb";
import { useNavigate } from 'react-router-dom';
import { FaWhatsapp } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";

import { AuthContexts } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

import axios from 'axios';


const Categorys = ["Student", "Working Professional", "Business", "Entrepreneur", "Freelancer", "Other"];
const Relations = ["Single", "In a relationship", "Married", "Divorced", "Widowed", "Other"];

function EditUserDetails() {

    const navigate = useNavigate();
    const { user } = AuthContexts();
    const { addNotification } = useNotification();
    const [details, setDetails] = useState(
        {
            category: user?.category || "",
            contactInfo: { whatsapp: user?.contactInfo?.whatsapp || "", tiktok: user?.contactInfo?.tiktok || "", instagram: user?.contactInfo?.instagram || "", youtube: user?.contactInfo?.youtube || "" },
            relationship: user?.relationship || ""
        });
    console.error(details)

    const submitDetails = async () => {
        try {
            const res = await axios.put("/api/v1/user/me", details, {
                withCredentials: true,
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            addNotification(res.data.message, "success");
            navigate("/")
            console.error(details)
        } catch (error) {
            addNotification("Error updating details", "error");
        }
    }



    return (
        <section className='w-full max-w-2xl mx-auto p-3'>
            <h1 className='text-3xl font-bold font-[emoji]'>Edit User Details</h1>




            <div>

                <div className=' border-b-zinc-900 border-b p-3'>
                    <h1 className='font-bold text-2xl font-[emoji]'>Category</h1>
                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><TbCategory /></span>
                        <select onChange={(e) => setDetails((prev) => ({ ...prev, category: e.target.value, }))} className=' font-bold font-[ui-rounded] outline-none'>
                            {Categorys.map((cat, i) => (
                                <option value={cat} key={i} >{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className=' border-b-zinc-900 border-b p-3'>
                    <h1 className='font-bold text-2xl font-[emoji]'>Contact Info</h1>

                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><FaWhatsapp /></span>
                        <input type="text" placeholder='WhatsApp' className='   outline-none w-full focus:ring-2 focus:ring-blue-600 rounded-lg p-2' value={details?.contactInfo?.whatsapp} onChange={(e) => setDetails({ ...details, contactInfo: { ...details.contactInfo, whatsapp: e.target.value } })} />
                    </div>
                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><AiFillTikTok /></span>
                        <input type="text" placeholder='TikTok' className='   outline-none w-full focus:ring-2 focus:ring-blue-600 rounded-lg p-2' value={details?.contactInfo?.tiktok} onChange={(e) => setDetails({ ...details, contactInfo: { ...details.contactInfo, tiktok: e.target.value } })} />
                    </div>
                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><FaInstagram /></span>
                        <input type="text" placeholder='Instagram' className=' outline-none w-full focus:ring-2 focus:ring-blue-600 rounded-lg p-2' value={details?.contactInfo?.instagram} onChange={(e) => setDetails({ ...details, contactInfo: { ...details.contactInfo, instagram: e.target.value } })} />
                    </div>
                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><IoLogoYoutube /></span>
                        <input type="text" placeholder='YouTube' className='  outline-none w-full focus:ring-2 focus:ring-blue-600 rounded-lg p-2' value={details?.contactInfo?.youtube} onChange={(e) => setDetails({ ...details, contactInfo: { ...details.contactInfo, youtube: e.target.value } })} />
                    </div>

                </div>

                <div className=' border-b-zinc-900 border-b p-3'>
                    <h1 className='font-bold text-2xl font-[emoji]'>Relationship</h1>
                    <div className='flex items-center gap-3.5 text-xl mt-1'>
                        <span><TbCirclesRelation /></span>
                        <select onChange={(e) => setDetails((prev) => ({ ...prev, relationship: e.target.value, }))} className="font-bold font-[ui-rounded] outline-none" >
                            {Relations.map((rel, i) => (
                                <option key={i} value={rel}>{rel}</option>
                            ))}
                        </select>
                    </div>

                </div>
                <section className='w-full bg-gray-200 h-12 rounded-2xl my-3 flex items-center justify-center'>
                    <button className='font-medium ' onClick={submitDetails}>Save changes</button>
                </section>

            </div>

        </section>
    )
}

export default EditUserDetails
