import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const Layout = () => {
  return (
    <div className='flex h-screen'>
        <Sidebar/>
        <main className='flex-1'>
            <div className='p-5 sm:p-4 pt-20 lg:p-8  mx-auto'>
                <Outlet/> 
            </div>
           
        </main>
    </div>
  )
}

export default Layout