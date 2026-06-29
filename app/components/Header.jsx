import React from 'react'

import Logo from './Logo'
import HeaderMenu from './HeaderMenu'
function Header() {
  return (
    <header className='max-w-screen-xl mx-auto px-4 bg-white py-5 border-b border-b-black/20'>
       <div className='flex items-center justify-between'>
       <Logo/>
       <HeaderMenu/>
       <div>Other</div>
       </div>
    </header>
  )
}

export default Header
