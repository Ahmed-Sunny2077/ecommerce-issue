import React from 'react'
import { Link } from 'react-router'


const Cart = ({hayy, isopen}) => {
  return (
    <>
    <section className='w-full h-screen absolute top-0 left-0 z-10'>

        <div onClick={() => hayy(false)} className='w-full h-screen bg-[#00000073]'>
            
        </div>

        <div className={`w-100 h-screen bg-white absolute top-0 right-0 p-5 ${isopen? 'scale-100 animate-bounce [animation-iteration-count:2]' : 'scale-0'} `}>
            <h2 className='text-xl text-[#000] font-popppind font-medium'>CART</h2>

            
            <div className='w-full h-[790px] overflow-y-auto'>

            {/* ---------Cart Products */}
            <div className='flex gap-5 items-center mt-5'>
                <div className='w-15 h-15 rounded-[5px] bg-black'>
                    {/* <img src={cartlogo} alt="logo" /> */}
                </div>
                <div>
                    <h2 className='text-lg text-black font-popppind font-medium'>Product Name</h2>
                    <p className='text-[12px] text-black font-popppind font-medium'>Product price</p>
                </div>
            </div>

            </div>


            {/* -------checkout btn and product sum */}
            <div className='flex justify-between items-center'>
                <p className='text-[14px] text-black font-normal font-popppind'>Subtotal</p>
                <p className='text-[16px] text-black font-medium font-popppind'>$340</p>
            </div>

            <Link className='w-full py-3 bg-[#111827] rounded-[10px] flex justify-center items-center text-base text-white font-medium font-popppind active:scale-[1.03]' to={'/'}>CheckOut</Link>
        </div>
    </section>
    
    </>
  )
}

export default Cart