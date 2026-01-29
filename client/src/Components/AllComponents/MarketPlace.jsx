
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import Products from '../Common/Products';
import { useNotification } from "../contexts/NotificationContext";

function MarketPlace() {
  const { addNotification } = useNotification();

  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const getAllProducts = async () => {
    try {
      const res = await axios.get("/api/v1/product/", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setProducts(res?.data?.products)
    } catch (error) {
      addNotification("Error fetching products", "error");
    }
  };


  useEffect(() => {
    getAllProducts();
  }, [])

  return (
    <section className='p-3'>
      <h1 className='font-bold font-serif mb-2'>Today`s Picks</h1>

      {products.length > 0 ? (
        <Products items={products} />
      ) : (
        <p className="text-gray-500">No products found.</p>
      )}

    </section>
  )
}

export default MarketPlace
