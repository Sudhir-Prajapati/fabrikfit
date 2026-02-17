import React from 'react'
import Header from '../components/HomeComponent/Header'
import Hero from '../components/HomeComponent/Hero'
import ProductionGrid from '../components/HomeComponent/ProductionGrid'
import ShopByCategory from '../components/HomeComponent/ShopByCategory'
import Reviews from '../components/HomeComponent/Reviews'
import Footer from '../components/HomeComponent/Footer'

const Home = () => {
  return (
    <>
        <Header/>
        <Hero/>
        <ProductionGrid/>
        <ShopByCategory/>
        <Reviews/>
        <Footer/> 
    </>
  )
}

export default Home