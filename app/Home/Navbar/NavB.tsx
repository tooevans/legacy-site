'use client'

import { navLinks } from "@/constants/Constant"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import { HiBars3BottomLeft, HiBars3BottomRight } from "react-icons/hi2"

type Props ={
    openNav:()=>void
}

const NavB = ({openNav}:Props) => {

   /* const navLinks = [
        {href: '/', label: "Home"},
        {href: '/about', label: "About"},
        {href: '/testimonials', label: "Testimonials"},
        {href: '/contact', label: "Contact"},
        {href: '/doctors', label: "Doctor's Lounge"},
    ]  */

    const [navBg, setNavBg] = useState(false);

    useEffect(() => {
        const handler = () => {
            if (window.scrollY >= 90) setNavBg(true);
            if (window.scrollY < 90) setNavBg(false);
        };
        

    window.addEventListener("scroll", handler);

    return () => {
        window.removeEventListener("scroll", handler);
    }
    },[]);
    return(
        <div
            className={`fixed ${navBg ? 'bg-white shadow-md':'fixed'}
            w-full transition-all duration-200 h-[12vh] z-[1000]`}
        >
            <div 
                className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto"
            >
                {/* LOGO */}
                <h1 className="text-xl md:text-3xl font-bold">
                    <span className="text-3xl md:text-4xl text-blue-500">L</span>egacy
                </h1>
                {/* NavLinks */}
                <div className="hidden lg:flex items-center space-x-10">
                    {navLinks.map((link)=>{
                        return (
                            <Link href={link.url} key={link.id} >
                                <p className="nav_link">{link.label}</p>
                            </Link>
                        );
                    })}
                </div>
                {/* Buttons */}
                <div className="flex items-center space-x-4">
                    <button
                        className="md:px-8 md:py-2.5 px-6 py-2 text-white font-semibold text-base
                        bg-blue-700 hover:bg-blue-900 transition-all duration-200 rounded-full"
                    >
                        <a href="https://legacy-dashboard-three.vercel.app/">Join Us</a>
                        
                    </button>
                    
                    {/* Menu */}
                    <HiBars3BottomRight
                        className="w-8 h-8 cursor-pointer text-black lg:hidden"
                        onClick={openNav}
                    />
                </div>
            </div>
        </div>
    )
}

export default NavB