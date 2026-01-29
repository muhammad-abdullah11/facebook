import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useNotification } from "../contexts/NotificationContext";

export default function AddProduct() {

  const navigate = useNavigate()
  const { addNotification } = useNotification();

  const [loading, setLoading] = useState(null)
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null)
  const [productsForm, setProductForm] = useState({
    productName: "",
    price: "",
    description: "",
    location: "",
    sellerInfo: {
      name: "",
      email: "",
      phoneNo: ""
    }
  });


  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setProductForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  useEffect(() => {
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    setPreview(fileUrl);
    return () => URL.revokeObjectURL(fileUrl);
  }, [file]);


  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!file) {
      addNotification("File is required!", "error");
      return;
    }

    const formData = new FormData();
    formData.append("productImage", file);
    formData.append("productName", productsForm.productName);
    formData.append("price", productsForm.price);
    formData.append("description", productsForm.description);
    formData.append("location", productsForm.location);
    formData.append("sellerInfo", JSON.stringify(productsForm.sellerInfo));

    try {
      setLoading(true);
      const res = await axios.post("/api/v1/product/", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });


      addNotification("Product added successfully!", "success");
      navigate("/");
    } catch (error) {
      addNotification("Error adding product", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full md:flex flex-row space-y-1.5 md:gap-3'>
      <section className='p-3  w-full md:w-1/3 bg-gray-100'>
        <h1 className='text-2xl font-bold font-[techno]'>Place your product</h1>
        <form className='w-full p-2' onSubmit={onSubmitHandler}>

          <div className=" mb-3 w-full">
            <input
              type="file"
              required
              accept='image'
              onChange={(e) => setFile(e.target.files[0])}
              placeholder="product name?"
              className="p-2 rounded-md w-full outline-1 outline-zinc-700"
            />
          </div>

          <div className=" mb-3 w-full">
            <input
              type="text"
              required
              name='productName'
              value={productsForm.productName}
              onChange={onChangeHandler}
              placeholder="product name?"
              className="p-2 rounded-md w-full outline-1 outline-zinc-700"
            />
          </div>

          <div className=" mb-3 w-full">
            <input
              type="text"
              required
              name='price'
              value={productsForm.price}
              onChange={onChangeHandler}
              placeholder="price?"
              className="p-2 w-full rounded-md outline-1 outline-zinc-700"
            />
          </div>

          <div className=" mb-3 w-full">
            <input
              type="text"
              required
              name='location'
              value={productsForm.location}
              onChange={onChangeHandler}
              placeholder="location?"
              className="p-2 w-full rounded-md outline-1 outline-zinc-700"
            />
          </div>

          <div className=" mb-3 w-full">
            <textarea
              rows="3"
              type="text"
              required
              name='description'
              value={productsForm.description}
              onChange={onChangeHandler}
              placeholder="description?"
              className="p-2 w-full rounded-md outline-1 outline-zinc-700"
            ></textarea>
          </div>

          <div className=" mb-3 w-full flex flex-wrap gap-3">
            <input
              type="text"
              required
              value={productsForm.sellerInfo.name}
              onChange={(e) => setProductForm((prev) => ({ ...prev, sellerInfo: { ...prev.sellerInfo, name: e.target.value } }))}
              placeholder="seller name?"
              className="p-2 w-[48%] rounded-md outline-1 outline-zinc-700"
            />
            <input
              type="text"
              required
              value={productsForm.sellerInfo.phoneNo}
              onChange={(e) => setProductForm((prev) => ({ ...prev, sellerInfo: { ...prev.sellerInfo, phoneNo: e.target.value } }))}
              placeholder="seller phoneNo?"
              className="p-2 w-[48%] rounded-md outline-1 outline-zinc-700"
            />
            <input
              type="email"
              required
              value={productsForm.sellerInfo.email}
              onChange={(e) => setProductForm((prev) => ({ ...prev, sellerInfo: { ...prev.sellerInfo, email: e.target.value } }))}
              placeholder="seller email?"
              className="p-2 w-[48%] rounded-md outline-1 outline-zinc-700"
            />

          </div>


          <button
            type="submit"
            className="w-full btn-basic-blue"
          >
            {loading ? "Adding..." : "Added Product"}

          </button>
        </form>
      </section>

      {preview && (
        <section className='p-3 w-full md:w-1/3 bg-zinc-400 border-2'>
          <h1 className='font-bold text-xl'>Image Preview</h1>
          <img className='w-full h-full' src={preview} />
        </section>
      )}
    </div>
  )
}
