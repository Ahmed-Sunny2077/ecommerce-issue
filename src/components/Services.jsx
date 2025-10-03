import React from 'react'
import { LiaShippingFastSolid } from "react-icons/lia";
import { CiGlobe } from "react-icons/ci";
import { RiRefund2Fill } from "react-icons/ri";
import cube from '../assets/Images/cube.png'
const Services = () => {
  return (
    <>
    <section  id='services'>
        <div className="container">
            <div className='border border-[#E5E7EB] rounded-[16px] px-6 py-10 mt-[52px] flex justify-between' >
                <div className=' border-r border-[#4B5563] w-[303px] flex gap-[16px] items-center'>
                    <LiaShippingFastSolid className='text-3xl ml-10 ' />
                    <div>
                        <h2 className='text-[18px] text-[#111827] font-semibold font-poppins' >
                            Free shipping
                        </h2>
                        <p className='text-[14px] font-regular font-poppins text-[#4B5563]' >On orders over $50.00</p>
                    </div>
                </div>
                <div className=' border-r w-[303px] flex gap-[16px] items-center'>
                   <img src={cube} className='w-[24px] ml-10 ' alt="cube" />
                    <div>
                        <h2 className='text-[18px] text-[#111827] font-semibold font-poppins' >
                            Very easy to return
                        </h2>
                        <p className='text-[14px] font-regular font-poppins text-[#4B5563]' >Just phone number</p>
                    </div>
                </div>
                <div className=' border-r w-[303px] flex gap-[16px] items-center'>
                    <CiGlobe className='text-3xl ml-10 ' />
                    <div>
                        <h2 className='text-[18px] text-[#111827] font-semibold font-poppins' >
                            Worldwide delivery
                        </h2>
                        <p className='text-[14px] font-regular font-poppins text-[#4B5563]' >Fast delivery worldwide</p>
                    </div>
                </div>
                <div className='  w-[303px] flex gap-[16px] items-center'>
                    <RiRefund2Fill className='text-3xl ml-10 ' />
                    <div>
                        <h2 className='text-[18px] text-[#111827] font-semibold font-poppins' >
                            Refunds policy
                        </h2>
                        <p className='text-[14px] font-regular font-poppins text-[#4B5563]' >60 days return for any reason</p>
                    </div>
                </div>

            </div>    
        </div>    
    </section>



    </>
  )
}

export default Services