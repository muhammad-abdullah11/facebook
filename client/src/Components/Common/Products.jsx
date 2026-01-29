import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Products({items}) {
  const navigate = useNavigate()
  const [products,setProducts]= useState({items})
  useEffect(()=>{
    console.error("Props",items)
    setProducts(items)
  },[])
    return (
    <div>
        <section className='p-2 grid grid-cols-2 md:grid-cols-4 justify-around gap-x-1 gap-y-3'>
       {products.length>0 && (
        products.map((product,i)=>(

          <div key={i} className='h-52  border-2  rounded-lg'>
          <div>
            <img onClick={() => navigate(`/productinfo/${product._id}`)} alt={product.productName} src={product.productImage} className='w-full h-28 object-none rounded-md' />
          </div>
          <div className='ml-2'>
            <div className='flex gap-2'>
            <h1 className='font-black'>Price:  Rs</h1><span className='font-normal text-blue-700'>{product.price}</span>
            </div>
            <div className='flex gap-2'>
            <h1 className='font-black'>Product:</h1><span className='font-normal text-blue-700'>{product.productName}</span>
            </div>
          </div>
        </div>
        )))}

        
      </section>
    
    </div>
  )
}

export default Products
