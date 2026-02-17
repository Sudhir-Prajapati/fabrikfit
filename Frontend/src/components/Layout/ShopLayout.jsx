import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../HomeComponent/Header'
import Footer from '../HomeComponent/Footer'

const ShopLayout = () => {
  return (
    <div>
        <Header/>
        {/* Shop Layout */}
        <Outlet/>
        <Footer/>
    </div>
  )
}
export default ShopLayout
