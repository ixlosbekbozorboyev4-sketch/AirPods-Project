import React from 'react'
import "./Footer.css"
import logo from "../../assets/logo.png"
import { CardSim } from 'lucide-react'

function Footer() {
  return (
    <>
        <div className='container_1'>
            <img src={logo} alt="" />

            <div className='texts'>
                <h3 className='cursor-pointer'>iMac</h3>
                <h3 className='cursor-pointer'>iPad</h3>
                <h3 className='cursor-pointer'>iPhone</h3>
            </div>

            <div className='cards'>
                <img src="/visa-card.png" alt="visacard" />
                <img src="/master-card.png" alt="mastercard" />
            </div>
        </div>
    </>
  )
}

export default Footer