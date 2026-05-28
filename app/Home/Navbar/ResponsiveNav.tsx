'use client'

import React, { useState } from 'react'
import NavB from './NavB'
import MobileNav from './MobileNav'

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState(false)

  const handleNavShow = () => {
    setShowNav(true);
  };

  const handleNavHide = () => {
    setShowNav(false);
  };

  return (
    <div>
        <NavB openNav={handleNavShow} />
        
        <MobileNav showNav={showNav} closeNav={handleNavHide} />
    </div>
  )
}

export default ResponsiveNav