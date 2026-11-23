import { Home, Search, ShoppingBag } from 'lucide-react'
import React from 'react'
import "./Nav.css"
import logo from '../../assets/logo.png'


function Nav() {
  return (
    <>
      <header className='w-100% bg-[#282828] h-[80px] flex justify-around'>
        <div className=' w-[40%] flex items-center gap-[40px] font-[600]'>
          <img className='w-[150px] cursor-pointer' src={logo} alt="Logo" />
          <h3 className='cursor-pointer'>iMac</h3>
          <h3 className='cursor-pointer'>iPad</h3>
          <h3 className='cursor-pointer'>iPhone</h3>
        </div>

        <div className='flex items-center gap-[30px]'>
          <h3 className='cursor-pointer'><Search /></h3>
          <h3 className='cursor-pointer'><ShoppingBag /></h3>
        </div>
      </header>
    </>
  )
}

export default Nav