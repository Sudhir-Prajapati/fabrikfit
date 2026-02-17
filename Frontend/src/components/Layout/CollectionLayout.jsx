import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../HomeComponent/Header'
import Footer from '../HomeComponent/Footer'

const CollectionLayout = () => {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default CollectionLayout
