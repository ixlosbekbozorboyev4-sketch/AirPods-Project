import React from 'react'
import Nav from '../Nav/Nav'
import "./Header.css"
import { ExternalLink } from 'lucide-react'


function Header() {
  return (
    <>
      <Nav />


      <div className='div'>
        <h1>AirPods Pro</h1>
        <button className='btn'><a href="https://www.apple.com/airpods-pro/" target='_blank' className='flex' >OFFICIAL SITE <ExternalLink size={21}/></a></button>
      </div>
    </>
  )
}

export default Header