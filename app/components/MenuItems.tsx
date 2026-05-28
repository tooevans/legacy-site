import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaBook, FaCog, FaFile, FaFileAlt, FaHome, FaList, FaMedkit, FaQuestion, FaSignOutAlt, FaUser, FaUserAlt } from 'react-icons/fa'
import { FaBookMedical, FaFlask, FaHeartPulse } from 'react-icons/fa6'

const menuList = [
    {
        title: "Menu",
        items: [
            {
                icon: <FaHome />,
                label: "Home",
                href: "/admin",
                visible: ["admin", "doctor", "patient"],
            },
            {
                icon: <FaUserAlt />,
                label: "Patients",
                href: "/patient",
                visible: ["admin", "doctor", "patient"],
            },
            {
                icon: <FaFileAlt />,
                label: "Med History",
                href: '/records',
                visible: ["admin", "doctor", "patient"],
            },
            {
                icon: <FaFile />,
                label: "Complains",
                href: '/complains',
                visible: ["admin", "doctor", "patient"],
            },
            {
                icon: <FaHeartPulse />,
                label: "Vitals",
                href: "/vitals",
                visible: ["admin", "doctor", "patient"],
            },
            /*{
                icon: <FaFlask />,
                label: "Labs",
                href: "/"
            },
            {
                icon: <FaFile />,
                label: "Diagnosis",
                href: "/"
            },*/
            {
                icon: <FaMedkit />,
                label: "Prescription",
                href: "/prescription",
                visible: ["admin", "doctor", "patient"],
            },
        ],
    },
    {
        title: "OTHER",
        items: [
            {
                icon: <FaUser />,
                label: "Profile",
                href: "/"
            },
            {
                icon: <FaCog />,
                label: "Settings",
                href: "/"
            },
            {
                icon: <FaSignOutAlt />,
                label: "Logout",
                href: "/signout"
            },
        ]
    }
]

const MenuItems = () => {
  return (
    <div className='mt-4 text-sm'>
        {menuList.map(i=>(
            <div className='flex flex-col gap-2' key={i.title}>
                <span className='hidden lg:block text-gray-600 font-light my-4'>{i.title}</span>
                {i.items.map(item=>(
                    <Link 
                        href={item.href} 
                        key={item.label}
                        className='flex items-center justify-center lg:justify-start gap-4 text-gray-700 py-2 md:px-2 rounded-md hover:bg-blue-400'
                    >
                        <span>{item.icon}</span>
                        <span className='hidden lg:block'>{item.label}</span>
                    </Link>
                ))}
            </div>
        ))}
    </div>
    
  )
}

export default MenuItems