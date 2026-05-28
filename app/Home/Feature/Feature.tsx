import React from 'react'
import { FaLayerGroup } from 'react-icons/fa'

const Feature = () => {

    const features = [
        {
            icon: <FaLayerGroup className='text-red-400' />,
            text: '50+ Qualified Doctors',
        },
        {
            icon: <FaLayerGroup className='text-blue-400' />,
            text: 'Multiple useful features',
        },
        {
            icon: <FaLayerGroup className='text-red-400' />,
            text: 'Real time updating of user records',
        },
        {
            icon: <FaLayerGroup className='text-red-400' />,
            text: 'Use it an any health facility',
        },
    ];
  return (
    <div className='bg-blue-50 pt-20 pb-20'>
        <div className='w-[80%] mx-auto text-center'>
            <h1 className='mt-6 text-2xl md:text-3xl capitalize font-bold text-center'>
                All records in one place
            </h1>
            <div className='grid mt-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {features.map((feature, index) => (
                    <div
                        data-aos="flip-right"
                        data-aos-anchor-placement="top-center"
                        data-aos-delay={`${index * 100}`}
                        key={index}
                        className='flex items-center justify-center p-4 bg-white rounded-lg shadow-md space-x-3'
                    >
                        <div className='text-3xl w-14 h-14 bg-gray-500 bg-opacity-10 flex items-center justify-center 
                        flex-col rounded-full'>
                            <span> {feature.icon} </span>
                        </div>
                        <span className='font-semibold'>{feature.text}</span>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Feature