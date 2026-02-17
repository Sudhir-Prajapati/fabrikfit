import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "../Pages/Home"
import ShopLayout from "../components/Layout/ShopLayout"
import Men from "../Pages/shop/Men"
import Women from "../Pages/shop/Women"
import AccessoriesLayout from "../components/Layout/AccessoriesLayout"
import CollectionLayout from '../components/Layout/CollectionLayout'
import Essentials from '../Pages/Collection/Essentials'
import Streetwear from '../Pages/Collection/Streetwear'
import Workwear from '../Pages/Collection/Workwear'
import LookBook from '../components/LookBook'
import Contact from '../components/Contact'
import CartPage from '../Pages/CartPage'
import Shoe from '../Pages/shop/Accessories/Shoe'
import MenAccessories from '../Pages/shop/Accessories/MenAccessories'
import WomenAccessories from '../Pages/shop/Accessories/WomenAccessories'

const AppRoutes = () => {
    const router = createBrowserRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:"/shop",
      element:<ShopLayout/>,
      children:[
        {
          path:"men",
          element: <Men/>
        },
        {
          path:"women",
          element:<Women/> ,
        },
        {
          path:"accessories",
          element: <AccessoriesLayout/>,
          children:[
            { 
              path: "Shoe", 
              element: <Shoe/> 
            },
            { 
              path: "MenAccessories", 
              element: <MenAccessories/> 
            },
            { 
              path: "WomenAccessories", 
              element: <WomenAccessories/> 
            }
          ]
        },
      ]
    },
    {
      path:"/collection",
      element:<CollectionLayout/>,
      children:[
        {
          path:"essentials",
          element:<Essentials/>
        },
        {
          path:"streetwear",
          element:<Streetwear/>
        },
        {
          path:"workwear",
          element:<Workwear/>
        }
      ]
    },
    {
      path:"/lookbook",
      element:<LookBook/>
    },
    {
      path:"/contact",
      element:<Contact/>
    },
    {
      path:"/cart",
      element:<CartPage/>
    }
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default AppRoutes
