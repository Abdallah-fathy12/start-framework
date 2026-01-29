import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return <>

    <Navbar/>
    {/* routing here
    outlet ===>>> responsable to show childern of Layout Component */}
    <Outlet></Outlet>
    <Footer/>
  </>
}
