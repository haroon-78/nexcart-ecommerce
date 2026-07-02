"use client"

import { AlignLeft } from 'lucide-react'
import React, { useState } from 'react'
import SideMenu from './SideMenu'

function MobileMenu() {
    const [isSidebaroOpen,setIsSideBarOpen] = useState(false)
  return (
    <>
      <button onClick={()=> setIsSideBarOpen(!isSidebaroOpen)
      }>
        <AlignLeft className='hover:text-dark hoverEffect md:hidden hover:cursor-pointer md:gap-0'/>
      </button>
      
      <div className='md:hidden'>
        <SideMenu
        isOpen ={isSidebaroOpen}
        onClose = {()=> setIsSideBarOpen(false)}
        />
      </div>
      
    </>
  )
}

export default MobileMenu
