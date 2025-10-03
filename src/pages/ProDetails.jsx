import React, { useEffect, useState } from 'react'
import CommonHead from '../components/Common/CommonHead'
import ProductCards from '../components/Common/ProductCards'
import { FaStar } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { RiShoppingBag4Line } from "react-icons/ri";
import { HiOutlineSparkles } from "react-icons/hi2";
import { useParams } from 'react-router';
import axios from 'axios';


const ProDetails = () => {
    const[singleProduct , setsingleProduct] = useState('')
    const [images , setimages] = useState('')

    const paramsData =useParams()
    console.log(paramsData)

        useEffect (()=>{
            axios.get(`https://dummyjson.com/products/${paramsData.ProductId}`)
            .then((res)=>{setsingleProduct(res.data) , setimages(res.data.images?.[0])})
    .catch((err)=>{console.log(err)})
        },[])

        console.log(setsingleProduct)

  return (
    <>
        <section id='ProductDetails'>
            <div className="container">
                <div className="ProductRow lg:flex lg:justify-between">
                    {
                        singleProduct ? (
                    <div className="ProductImage lg:flex gap-6 py-[20px] px-[40px]">
                        <div className='mt-[16px] lg:mt-0 flex-col lg:flex gap-[40px] lg:gap-4 '>
                            {
                                singleProduct.images?.map((item , i)=>(
                                    <button key={i} onClick={()=>setimages(item)} className='w-[70px] lg:w-[140px] h-[79px] lg:h-[157px] rounded-[16px] overflow-hidden bg-gray-200 ml-2 lg:ml-0'>
                                        <img src={item} alt="Product Image" />
                                    </button>
                                ))
                            }
                        </div>
                        <div className='w-[312px] lg:w-[640px] h-[330px] lg:h-[678px] rounded-[16px] bg-gray-200 '>
                            <img src={images} alt="" />
                        </div>
                    </div>

                        )
                        : (
                            <div className="bg-white ProductImage lg:flex gap-6 py-[20px] px-[40px]">
                <div className='mt-[16px] lg:mt-0 flex-col lg:flex gap-[40px] lg:gap-4 '>
                <button className='w-[70px] lg:w-[140px] h-[79px] lg:h-[157px] rounded-[16px] bg-gray-200 animate-pulse ml-2 lg:ml-0'></button>
                <button className='w-[70px] lg:w-[140px] h-[79px] lg:h-[157px] rounded-[16px] bg-gray-200 animate-pulse ml-2 lg:ml-0'></button>
                <button className='w-[70px] lg:w-[140px] h-[79px] lg:h-[157px] rounded-[16px] bg-gray-200 animate-pulse ml-2 lg:ml-0'></button>
                </div>
                        <div className='w-[312px] lg:w-[640px] h-[330px] lg:h-[678px] rounded-[16px] bg-gray-200 animate-pulse'></div>
                    </div>

)
}
                        <div className='lg:hidden'>
                            <h2 className='w-[312px] h-[44px] text-[24px] font-semibold font-popppind text-[#111827] mt-[20px] ml-[45px]'>
                            Black Automatic Watch
                        </h2>
                        </div>
                    <div className="productoptions w-[312px] ml-[40px] lg:ml-0 lg:w-[460px] p-[33px] border border-[#E5E7EB] rounded-[16px] h-fit">
                        <div className='lg:flex justify-between'>
                            <div className='flex items-center gap-1'><FaStar className='text-[#FBBF24]' />

                                <p className='text-base font-semibold font-popppind text-[#4B5563]'>
                                   {singleProduct.rating}
                                    .
                                    3 reviews
                                </p>
                            </div>
                            <div  >
                                <h2 className='text-2xl font-semibold font-popppind text-[#111827]'>$169.99</h2>
                                <h3 className='text-[14px] font-medium font-popppind text-[#4B5563] line-through'>$199.99</h3>
                            </div>
                        </div>
                        <h2 className='font-semibold font-popppind text-[16px] text-[#111827] '>Size: S</h2>
                        <div className='flex gap-[8px] mt-[12px] mb-[32px]'>
                            <button className='w-[72px] h-[44px] border border-[#E5E7EB] rounded-[12px] bg-[#0EA5E9] text-[#fff]' >S</button>
                            <button className='w-[72px] h-[44px] border border-[#E5E7EB] rounded-[12px] bg-[#0EA5E9] text-[#fff]' >M</button>
                            <button className='w-[72px] h-[44px] border border-[#E5E7EB] rounded-[12px] bg-[#0EA5E9] text-[#fff]' >L</button>
                            <button className='w-[72px] h-[44px] border border-[#E5E7EB] rounded-[12px] bg-[#0EA5E9] text-[#fff]' >XL</button>
                            <button className='w-[72px] h-[44px] border border-[#E5E7EB] rounded-[12px] bg-[#0EA5E9] text-[#fff]' >2XL</button>
                        </div>
                        <div className='flex justify-between'>
                            <div className='py-2 px-3 rounded-[9999px] bg-[#E5E7EB] flex gap-4 items-center'>
                                <button className='w-6 h-6 border border-[#E5E7EB] bg-[#fff] rounded-full flex justify-center items-center'>
                                        <FiMinus />
                                </button>
                                <h2>
                                    1
                                </h2>
                                <button className='w-6 h-6 border border-[#E5E7EB] bg-[#fff] rounded-full flex justify-center items-center'>
                                        <FiPlus />
                                </button>

                            </div>
                            <button className='py-[16px] px-[32px] bg-[#111827] text-base font-medium font-popppind text-[#fff] rounded-[9999px] flex items-center gap-2'>
                                <RiShoppingBag4Line /> Add to cart
                            </button>
                        </div>
                        <div className='flex justify-between mt-[32px] '>
                            <h2 className='text-[16px] text-[#4B5563] font-normal font-popppind'>
                                $169.99 x 1
                            </h2>
                            <h2 className='text-[16px] text-[#4B5563] font-normal font-popppind'>
                                $169.99
                            </h2>
                        </div>
                         <div className='flex justify-between mt-[10px]'>
                            <h2 className='text-[16px] text-[#4B5563] font-normal font-popppind'>
                                Tax estimate
                            </h2>
                            <h2 className='text-[16px] text-[#4B5563] font-normal font-popppind'>
                                $0
                            </h2>
                        </div>
                        <div className='w-[394px] border border-[#E5E7EB] mt-[16px]'></div>
                        <div className='flex justify-between mt-[32px]'>
                            <h2 className='text-[16px] text-[#111827] font-semibold font-popppind'>
                                Total
                            </h2>
                            <h2 className='text-[16px] text-[#111827] font-semibold font-popppind'>
                                $169.99
                            </h2>
                        </div>
                    </div>
                </div>
                    <div>
                        <h2 className='w-[433px] h-[52px] text-[36px] font-semibold font-popppind text-[#111827] mt-[105px]'>
                            Black Automatic Watch
                        </h2>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                            The St. Louis Meramec Canoe Company was founded by Alfred Wickett in 1922. Wickett had
                            previously worked for the Old Town Canoe Co from 1900 to 1914. Manufacturing of the classic
                            wooden canoes in Valley Park, Missouri ceased in 1978.
                        </p>
                    </div>  
                        <div>
                        <h2 className='w-[433px] h-[52px] text-[36px] font-semibold font-popppind text-[#111827] mt-[60px]'>
                            Fabric + Care
                        </h2>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                           Material: Soft wool blend
                           Color: Various
                        </p>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                           Color: Various
                        </p>

                    </div>  
                        <div>
                        <h2 className='w-[433px] h-[52px] text-[36px] font-semibold font-popppind text-[#111827] mt-[60px]'>
                            Sale performance
                        </h2>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                            Sales: 0
                        </p>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                            Review Count: -
                        </p>
                        <p className='text-[16px] font-normal font-popppind text-[#4B5563] mt-[4px]'> 
                            Review Average: -
                        </p>
                    </div>  
                    <div>
                        <h2 className='w-[433px] h-[52px] text-[36px] font-semibold font-popppind text-[#111827] mt-[105px]'>
                           Keywords
                        </h2>
                        <div className='flex gap-2 mb-[96px]'>
                            <p className='w-[127px] h-fit border border-[#E5E7EB] rounded-[9999px] text-[12px] font-normal font-popppind text-[#4B5563] flex items-center justify-center '> <HiOutlineSparkles />men's fashion</p>
                            <p className='w-[127px] h-fit border border-[#E5E7EB] rounded-[9999px] text-[12px] font-normal font-popppind text-[#4B5563] flex items-center justify-center '> <HiOutlineSparkles />winter hat</p>
                            <p className='w-[127px] h-fit border border-[#E5E7EB] rounded-[9999px] text-[12px] font-normal font-popppind text-[#4B5563] flex items-center justify-center '> <HiOutlineSparkles />colorful accessory</p>
                            <p className='w-[127px] h-fit border border-[#E5E7EB] rounded-[9999px] text-[12px] font-normal font-popppind text-[#4B5563] flex items-center justify-center '> <HiOutlineSparkles />warm headwear</p>
                        </div>
                    </div>
                            <div className='mb-[40px]'>
                                <CommonHead text1={'Recommended products'}/>
                            </div>
                                <div className='flex gap-5 mb-[96px]'>
                                 <ProductCards/>
                                <ProductCards/>
                                <ProductCards/>
                                <ProductCards/>
                                </div>

                </div>
        </section>


    </>
  )
}

export default ProDetails