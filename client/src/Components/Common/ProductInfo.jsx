import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useNotification } from "../contexts/NotificationContext";

function ProductInfo() {

  const { addNotification } = useNotification();

  const { id } = useParams();
  const [product, setProduct] = useState(null)
  const fetchSingleProduct = async () => {
    try {
      const res = await axios.get(`/api/v1/product/${id}`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setProduct(res.data.product);

    } catch (error) {
      addNotification("Error fetching product", "error");
    }
  }


  useEffect(() => {
    fetchSingleProduct()
  }, [])


  return (
    <section className='max-w-6xl mx-auto p-4 md:p-8'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow-lg rounded-2xl overflow-hidden'>

        {/* Left Column: Image */}
        <div className='w-full'>
          <img
            src={product?.productImage}
            alt={product?.productName}
            className='w-full h-80 md:h-[500px] object-cover bg-gray-100 hover:scale-105 transition-transform duration-300'
          />
        </div>

        {/* Right Column: Info */}
        <div className='flex flex-col p-6 space-y-6'>
          <div>
            <h1 className='text-3xl font-bold text-gray-800 mb-2'>{product?.productName}</h1>
            <p className='text-2xl font-semibold text-blue-600 mb-1'>${product?.price}</p>
            <p className='text-gray-500 flex items-center gap-1'>
              <span className='font-medium'>Location:</span> {product?.location}
            </p>
          </div>

          <div className='border-t pt-4'>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Description</h2>
            <p className='text-gray-600 leading-relaxed'>{product?.description}</p>
          </div>

          <div className='border-t pt-4'>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Seller Information</h2>
            <div className='space-y-1 text-gray-700'>
              <p><span className='font-semibold'>Name:</span> {product?.sellerInfo?.name}</p>
              <p><span className='font-semibold'>Email:</span> {product?.sellerInfo?.email}</p>
              <p><span className='font-semibold'>Phone:</span> {product?.sellerInfo?.phoneNo}</p>
            </div>
          </div>

          <div className='border-t pt-4'>
            <h2 className='text-xl font-bold text-gray-800 mb-2'>Meet-up Location</h2>
            <div className='w-full h-64 rounded-xl overflow-hidden border'>
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.02!2d-122.084!3d37.422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb0b52d6d63d1%3A0xa0f2f0c7c0a92c0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1693412000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className='pt-4'>
            <button className='w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-md active:scale-95'>
              Contact Seller
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductInfo
