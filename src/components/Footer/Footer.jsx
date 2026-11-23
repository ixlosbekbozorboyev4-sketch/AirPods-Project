import React from 'react'
import "./Footer.css"
import { CardSim } from 'lucide-react'

function Footer() {
  return (
    <>
        <div className='container_1'>
            <img src="./src/assets/logo.png" alt="" />

            <div className='texts'>
                <h3 className='cursor-pointer'>iMac</h3>
                <h3 className='cursor-pointer'>iPad</h3>
                <h3 className='cursor-pointer'>iPhone</h3>
            </div>

            <div className='cards'>
                <img src="./public/visa-card.png" alt="visacard" />
                <img src="./public/master-card.png" alt="mastercard" />
            </div>
        </div>
    </>
  )
}

export default Footer