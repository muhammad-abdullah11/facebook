import React, { useState, useEffect } from 'react'
import Products from '../Common/Products'
import axios from 'axios';
import { useNotification } from "../contexts/NotificationContext";

function MyProducts() {
  const [products, setProducts] = useState([]);
  const { addNotification } = useNotification();
  const fetchLoginUserProducts = async () => {
    try {
      const res = await axios.get("/api/v1/product/me", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setProducts(res.data.products);
    } catch (error) {
      addNotification("Error fetching your products", "error");
    }
  };


  useEffect(() => {
    fetchLoginUserProducts();
  }, []);

  return (
    <div>
      <h2 className=" pl-3 text-2xl font-bold font-[techno] mt-4">My Products</h2>
      {products.length > 0 ? (
        <Products items={products} />
      ) : (
        <p className="text-gray-500">No products found.</p>
      )}
    </div>
  );
}

export default MyProducts;
