import React from 'react'

import { FaStar } from "react-icons/fa";
const ProductCards = () => {


  return (
      <>
      <div className=' flex gap-[20px]' >
        <div className='w-[309px] h-[448px]'>
        <div className='w-full h-[374px] bg-[#9a9c9e] rounded-[16px] overflow-hidden'>
        </div>
        <div className='flex justify-between items-center mt-5'>
            <h2 className='text-[16px] text-[#111827] font-semibold font-poppins'>Black Automatic Watch</h2>
            <h2 className='text-[16px] text-[#111827] font-semibold font-poppins'>$169.99</h2>
        </div>
        <div className='flex justify-between items-center mb-[15px] '>
            <p className='text-[14px] text-[#4B5563] font-normal font-poppins'>Accessories</p>
            <p className='text-[14px] text-[#4B5563] font-normal font-poppins'>$199.99</p>
        </div>
        <div className='flex items-center gap-1'>
            <FaStar className='text-yellow-300'/>
            <p className='text-[14px] text-[#4B5563] font-normal font-poppins'>4.9(98) </p>
        </div>
        </div>

      </div>      
    </>
  )
}

export default ProductCards