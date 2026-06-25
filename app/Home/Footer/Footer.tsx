import Link from 'next/link'
import React from 'react'
import { FaClock, FaDribbble, FaEnvelope, FaFacebook, FaMapMarkedAlt, FaPhoneAlt, FaTwitter } from 'react-icons/fa'
import { FaWebAwesome } from 'react-icons/fa6'

const Footer = () => {
  return (
    <div className='bg-white py-10'>
        <div className='w-[90%] mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                {/* Logo and Desc */}
                <div>
                    {/* Logo */}
                    <h1 className='text-xl md:text-2xl font-bold'>
                        <span className='text-3xl md:text-4xl text-blue-700'>L</span>egacy
                    </h1>
                    {/* Desc */}
                    <p className='mt-4 text-sm font-medium leading-[2rem] w-[80%] text-gray-700'>
                        Bringing you the best personalized Medicare
                    </p>
                </div>
                {/* About Us */}
                <div>
                    <h3 className='text-lg font-semibold text-gray-800'>About Us</h3>
                    <ul className='mt-4 space-y-4 text-sm font-semibold text-gray-500'>
                        <li>Customer Support</li>
                        <li>Support Center</li>
                        <li>About Us</li>
                        <li>Copyright</li>
                    </ul>
                </div>

                {/* Information */}
                <div>
                    <h3 className='text-lg font-semibold text-gray-800'>Our Information</h3>
                    <ul className='mt-4 space-y-4 text-sm font-semibold text-gray-500'>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Site Map</li>
                        <li></li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h3 className='text-lg font-semibold text-gray-800'>About Us</h3>
                    <ul className='mt-4 space-y-4 text-sm font-semibold text-gray-500'>
                        <li className='flex items-center'>
                            <FaMapMarkedAlt className='mr-2' />
                            Kenya
                        </li>
                        <li className='flex items-center'>
                            <FaPhoneAlt className='mr-2' />
                            +254 711 288 834
                        </li>
                        <li className='flex items-center'>
                            <FaClock className='mr-2' />
                            7 Days - 9am - 4pm
                        </li>
                        <li className='flex items-center'>
                            <FaEnvelope className='mr-2' />
                            afyalegacy2026@gmail.com
                        </li>
                    </ul>
                </div>
            </div>
            {/* Bottom Section */}
            <div className='mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center
            text-gray-600 text-sm'>
                <p className='text-center md:text-left'>
                    Copyright &copy; 2026 Legacy. All rights reserved.
                </p>
                <div className='flex items-center space-x-4 mt-4 md:mt-0'>
                    <span>Social: </span>
                    <Link
                        href='#'
                        className='text-gray-500 hover:text-gray-800'
                    >
                        <FaFacebook />
                    </Link>
                    <Link
                        href='#'
                        className='text-gray-500 hover:text-gray-800'
                    >
                        <FaTwitter />
                    </Link>
                    <Link
                        href='#'
                        className='text-gray-500 hover:text-gray-800'
                    >
                        <FaDribbble />
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer