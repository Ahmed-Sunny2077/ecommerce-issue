import React from 'react'
import { Link } from 'react-router'
import { MdOutlineArrowForward } from "react-icons/md";

const CommonExplore = ({text, startPrice}) => {
  return (
    <>
    <div className='w-[418px] p-10 border border-[#E5E7EB] rounded-2xl flex items-center justify-between'>
                <div>
                    <h2 className='text-2xl text-black font-semibold font-popppind'>{text}</h2>
                    <p className='text-[14px] text-[#4B5563] font-normal font-popppind'>{startPrice}</p>
                </div>

                <Link to={'/'} className='border-l-3 border-[#E5E7EB] pl-3 flex items-center gap-2'>
                Shop Now
                <MdOutlineArrowForward className='text-xl'/>

                </Link>
            </div>
    
    </>
  )
}

export default CommonExplore