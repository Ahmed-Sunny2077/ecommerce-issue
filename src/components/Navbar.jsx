import React from 'react'
import logo from '../assets/images/logo.png'
import { CiSearch } from "react-icons/ci";
import { RiUserLine } from "react-icons/ri";
import { BsCartDash } from "react-icons/bs";
import Cart from './Cart';
import { useState } from "react";

const Navbar = () => {

    const [showCart, setShowCart] = useState(false);




  return (
    <>
    <nav className='py-7'>
        <div className="container">
            <div className="menu-row flex items-center justify-between">
                
                
                <div className="menu-logo w-30">
                <a href="/" ><img src={logo} alt="logo" /></a>
                </div>

                <div className="menu-search w-100 h-13 bg-[#F8F8F8] rounded-[100px] flex items-center gap-3 px-6">
                    <CiSearch className='text-2xl'/>
                    <input type="text" placeholder='Search in products...' className='border-none outline-none w-full text-[14px] text-[#4B5563] font-normal font-popppind' />
                    </div>
                <div className="menu-icon flex gap-[22px]">
                    <button className='text-2xl text-[#485563] cursor-pointer'><RiUserLine/></button>
                    <button onClick={()=>setShowCart(true)} className='text-2xl text-[#485563] relative cursor-pointer'>
                        <BsCartDash/>
                        <div className="num bg-[#0EA5E9] w-5 h-5 flex justify-center items-center rounded-full text-[12px] text-[#fff] font-medium font-popppind absolute top-[-6px] right-[-6px]">3</div>
                        </button>
                </div>

            </div>
        </div>

        {
            showCart&&
            <Cart hayy={setShowCart} isopen={showCart}/>
        }


    </nav>
    
    </>
  )
}

export default Navbar