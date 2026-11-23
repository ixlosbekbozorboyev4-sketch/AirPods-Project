import React from 'react'
import "./Main.css"

function Main({ about, products }) {

    return (
        <>
            <div className='container'>
                {about.map((item) => (
                    <div className={item.class} key={item.id}>
                        <p className='p_1'>{item.text_1}</p>
                        <img src={item.img_url} alt="" />
                        <p className='p_2'>{item.text_2}</p>
                    </div>
                ))}
            </div>

            <div className='products'>
                {products.map((product) => (
                    <div key={product.id}>
                        <h2>{product.title}</h2>
                        <img src={product.img_url} alt="" />
                        <p>{product.price}</p>
                        <button>View</button>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Main