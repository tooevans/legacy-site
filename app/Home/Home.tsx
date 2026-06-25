'use client'

import React, { useEffect } from 'react'
import Hero from './Hero/Hero'
import WhyChoose from './WhyChoose/WhyChoose'
import Analytics from './Analytics/Analytics'
import Feature from './Feature/Feature'
import Review from './Review/Review'
import Price from './Price/Price'
import Offer from './Offer/Offer'
import AOS from 'aos'
import 'aos/dist/aos.css';
import ResponsiveNav from './Navbar/ResponsiveNav'
import Footer from './Footer/Footer'

const Home = () => {

  useEffect(() => {
    const initAos = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
        anchorPlacement: "top-bottom",
      });
    };
    initAos();
  }, []);
  
  return (
    <div className='overflow-hidden'>
      <ResponsiveNav />
      <Hero />
      <WhyChoose />
      <Analytics />
      <Feature />
      {/* <Review /> */}
      {/* <Price /> */}
      {/* <Offer /> */}
      <Footer />
    </div>
  )
}

export default Home