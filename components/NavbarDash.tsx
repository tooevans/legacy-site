'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { FaSearch } from 'react-icons/fa'
import { FaBullhorn, FaComment, FaMessage, FaUserDoctor } from 'react-icons/fa6'
import { Models } from 'appwrite'

const NavbarDash = () => {

    const [error, setError] = useState<string | null>(null)
    const [name, setName] = useState('')
    const [user, setUser] = useState<Models.User<Models.Preferences> |null>(null);

  return (
    <div className='flex items-center justify-between p-4'>
        {/* SEARCH BAR */}
        <div className='hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2'>
            <FaSearch width={14} height={14} />
            <input type='text' placeholder='Search..' className='w-[200px] p-2 bg-transparent outline-none' />
        </div>

        {/* ICONS AND USER */}
        <div className='flex items-center gap-6 justify-end w-full'>
            <div className='bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer'>
              <FaComment />
            </div>
            <div className='bg-white rounded-full w-7 h-7 flex items-center justify-center cursor-pointer relative'>
              <FaBullhorn />
              <div className='absolute -top-3 -right-3 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs'>1</div>
            </div>
            <div className='flex flex-col'>
              <span className='text-xs leading-3 font-medium'>{user?.name}</span>
              <span className='text-[10px] text-gray-500 text-right'>Admin</span>

            </div>
            <FaUserDoctor />
            
        </div>
    </div>
  )
}

export default NavbarDash