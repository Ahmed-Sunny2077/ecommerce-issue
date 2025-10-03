import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import { RiMenuSearchFill } from "react-icons/ri";
import { Link } from "react-router";


const ProductCard = ({image, title, price, category, discount, rating, stock , detailsClick}) => {
    



  return (
    <>

    <div className='w-[309px] h-[448px]'>
        <div className="img-part w-full lg:h-[347px] bg-gray-300 rounded-[16px] relative group overflow-hidden duration-1000 mb-5">
           <div>
            <button className=" w-10 h-10 bg-white text-xl absolute top-7 group-hover:right-7 right-[-50px] flex justify-center items-center rounded-full shadow-lg hover:bg-[#111827] hover:text-white transition-all duration-700">
             <Link to={"/"}>
                <FaCartPlus />
              </Link>
            </button>

            <button className=" w-10 h-10 bg-white text-xl absolute top-20 group-hover:right-7 right-[-50px] flex justify-center items-center rounded-full shadow-lg hover:bg-[#111827] hover:text-white transition-all duration-700'>">
              <Link onClick={detailsClick} to={"/productdetails"}>
                <RiMenuSearchFill />
              </Link>
            </button>
          </div>

            <img src={image} alt="ItemImage" />
        </div>
        <div className="flex items-center justify-between mt-5">
            <h2 className='text-base text-black font-semibold font-popppind'>{title}</h2>
            <h2 className='text-base text-black font-semibold font-popppind'>{price}</h2>
        </div>

        <div className="flex items-center justify-between">
            <p className='text-[14px] text-black font-normal font-popppind'>{category}</p>
            <p className='line-through text-[14px] text-black font-normal font-popppind'>{discount}</p>
        </div>

        <div className="flex items-center gap-1 mt-4">
            <FaStar className='text-[#FBBF24] text-xl'/>
            <p className='text-[14px] text-black font-normal font-popppind'>{rating}({stock})</p>

        </div>
    </div>
    
    </>
  )
}

export default ProductCard

