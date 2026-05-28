"use client"

import Image from "next/image";
import { useState } from "react";
import { account, ID } from "@/lib/appwriteConfig";
import React from 'react'
import Hero from "@/app/Home/Hero/Hero";
import WhyChoose from "@/app/Home/WhyChoose/WhyChoose";
import Analytics from "@/app/Home/Analytics/Analytics";
import Feature from "@/app/Home/Feature/Feature";
import Review from "@/app/Home/Review/Review";
import Home from "@/app/Home/Home";

const HomePage = () => {
  return(
    <div>
      <Home />
    </div>
  )
}

export default HomePage;

