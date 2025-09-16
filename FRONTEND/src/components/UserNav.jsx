import React, { useState } from 'react'
import logo from '/favicone.png'
import { Link } from 'react-router-dom'
import { IoSearch  } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";

const UserNav = () => {
const [manu, setManu]=useState(false)

  return (
    <div  onClick={()=>setManu(!manu)} className="w-[100%] flex flex-col md:flex-row justify-between p-4 bg-[#0A2540] text-[#FFFFFF] md:w-full  md:h-20 md:flex md:justify-between md:gap-4 md:items-center md:px-[40px]">
      
      <div className='flex justify-between w-full  md:w-[40px] md:h-[40px]'>
      {/* Logo */}
      <Link to='/' className="w-[40px] flex   h-[40px] md:w-[5vw] md:h-[5vw] ">
        <img className="w-full h-full object-cover " src={logo} alt="logo" />
      {/* maun for mob */}
      </Link>
      
        <div className='text-3xl md:hidden ' onClick={()=>setManu(!manu)}>
          <RxHamburgerMenu />
          </div>
          </div>     
      

      {/* Menu */}
      <div className={` flex flex-col  md:flex md:flex-row text-[5vw] md:gap-8 md:text-[1.4vw] md:font-semibold ${manu? "hidden":"block"}`}>
        <Link className='border-b-1 md:border-b-0 border-zinc-200 w- text-left' to="/">Home</Link>
        <Link className='border-b-1 md:border-b-0 border-zinc-200  text-left' to="/shop">Shop</Link>
        <Link className='border-b-1 md:border-b-0 border-zinc-200  text-left' to="/cart">Cart</Link>
        <Link className='border-b-1 md:border-b-0 border-zinc-200  text-left' to="/checkout">Checkout</Link>
        <Link className='border-b-1 md:border-b-0 border-zinc-200  text-left' to="/profile">Profile</Link>
      </div>
      
      {/* Search */}
      <div className="md:flex p-2 md:items-center md:justify-center md:mt-[2px] md:py-[2px] md:w-[240px] md:rounded-full md:border md:border-zinc-300 hidden">
        <input type="text" className="border-none outline-none flex-1" />
        <IoSearch />
      </div>
      
      {/* Login Status */}
      <div className={` ${manu? "hidden":"block"}`}>
        <button className={`px-2 py-2 md:mt-0 mt-2  bg-blue-600 rounded-lg md:px-8 md:py-2 md:text-white md:bg-blue-600 md:rounded-lg  `}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default UserNav
