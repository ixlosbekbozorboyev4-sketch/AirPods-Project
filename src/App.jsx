import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'

function App(props) {


  const about = [
    {
      id: 1,
      class: "right",
      text_1: "We refined the details of comfort, creating a new class of in-ear headphones with a customizable fit that forms an exceptional seal for Active Noise Cancellation. You’ll feel your music, not your headphones. Engineered with ultra-soft, tapered silicone tips in multiple sizes, they effortlessly conform to the unique geometry of your ear. Internal vents equalize pressure automatically, eliminating the plugged-in sensation common in traditional earbuds so you can listen for hours without fatigue. ",
      text_2: "",
      img_url: "./public/airpods-1.png"
    },
    {
      id: 2,
      class: "left",
      text_1: "The Wireless Charging Case delivers more than 24 hours of battery life to keep you and your AirPods Pro on the go. And it’s compatible with Qi-certified chargers. Simply place the case on a wireless charging mat and let it power up effortlessly—no cables required. An integrated LED indicator on the front lets you check your charge status at a glance, so you always know when you're ready to head out.",
      text_2: "",
      img_url: "./public/airpods-2.png"
    },
    {
      id: 3,
      class: "middle",
      text_1: "Use the force sensor to easily control music and calls, and switch between Active Noise Cancellation and Transparency mode. Built directly into the stem, the intuitive force sensor responds to a gentle press with crisp, tactile feedback—eliminating accidental touches when adjusting your earbuds.",
      text_2: "Designed to keep up with you, AirPods Pro are sweat and water resistant,1 and they feature an expanded mesh microphone port that improves call clarity in windy situations. Whether you're pushing through an intense workout or caught in an unexpected light rain, their durable, IPX4-rated build handles moisture effortlessly.",
      img_url: "./public/airpods-3.png"
    }
  ]

  const product_inform = [
    {
      id: 1,
      title: "Iphone 11 Pro",
      img_url: "https://assets.asaxiy.uz/product/items/desktop/4224a3a6f89de769b3ac92be5c4cb0452020042418331230820SEorxvDfT0.jpg.webp",
      price: "STARTING AT $999",
    },
    {
      id: 2,
      title: "Iphone 11",
      img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoRMyWaJ5ftJTeKS1ZVxXTj3y1k5ur2pF_RZU2tonTwJA20iSFgjtwk_U&s=10",
      price: "STARTING AT $699",
    },
    {
      id: 3,
      title: "Iphone SE",
      img_url: "https://maxcom.uz/storage/product/4Ja1vnoQa2ot5VqWtBjNEQGXFTGbcYlCcINvpOaC.png",
      price: "STARTING AT $399",
    },
    {
      id: 4,
      title: "Iphone XR",
      img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsxhTFTUq6NOSuTjaUxdLrCof3Ds8DtGuiOm5ZC16ieQ&s=10",
      price: "STARTING AT $599",
    }
  ]


  return (
    <>
      <Header />
      <Main about={about} products={product_inform} />
      <Footer />
    </>
  )
}

export default App
