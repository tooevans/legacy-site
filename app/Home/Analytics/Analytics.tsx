import Image from 'next/image'
import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

const Analytics = () => {
  return (
    <div className='pt-24 pb-16'>
        <div className='w-[95%] sm:w-[80%] mx-auto items-center grid grid-cols-1 lg:grid-cols-2 gap-10'>
            {/* Image COntent */}
            <div
                data-aos="fade-up"
                data-aos-anchor-placement="top-center"
                data-aos-delay="100"
            >
                <Image
                    src="/images/medical.png"
                    alt='image'
                    width={500}
                    height={500}
                    className='object-contain'
                />
            </div>
            {/* Text Content */}
            <div className='p-6'>
                <h1 className='text-base font-semibold text-blue-500'>
                    Client Tracking and insights
                </h1>
                <h1 className='mt-4 text-xl sm:text-2xl md:text-3xl font-bold text-gray-900'>
                    Get client satisfaction
                </h1>
                <p className='mt-4 text-gray-500 text-sm font-medium leading-[2rem]'>
                    
                </p>
                <ul className='mt-7 space-y-2 text-gray-800'>
                    <li className='flex items-center font-semibold'>
                        <FaCheckCircle className="text-green-500 mr-2" />
                        Enjoy more feature with our paid program
                    </li>
                     <li className='flex items-center font-semibold'>
                        <FaCheckCircle className="text-green-500 mr-2" />
                        Get all records at the comfort of your phone
                        
                    </li>
                     <li className='flex items-center font-semibold'>
                        <FaCheckCircle className="text-green-500 mr-2" />
                        Use AI to schedule follow ups.
                        
                    </li>
                </ul>
                <button className='mt-8 px-8 py-3 bg-gray-100 text-gray-500 font-semibold 
                rounded-full hover:bg-blue-800 transition-all duration-200 hover:text-white'>

                    <a href='https://legacy-dashboard-three.vercel.app/'>Explore More &rarr;</a>
                    
                </button>
            </div>
        </div>
    </div>
  )
}

export default Analytics