import React, { useState } from 'react'
import Features from '../Features/Features'
import Reviews from '../Reviews/Reviews'
import Pricing from '../Pricing/Pricing'

export default function Home() {



    
  return <>
    
    <div className=" flex items-center md:pb-32 md:ps-20 ps-5 main-bg bg-cover bg-top h-screen">
      <div className=' flex flex-col justify-center items-center gap-5'>
        <h1 className=' text-white md:text-5xl text-4xl font-bold'>Welcome to, TaskFlow</h1>
        <p className=' text-white md:text-lg font-sans font-normal text-center'>Ready to conquer your day? Let's turn your to-dos<br/> into done's!</p>
        <button type="button" class="text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-base px-5 py-2.5 text-center me-2 mb-2">Sign Up </button>
      </div>
    </div>
    <Features/>
    <Reviews/>
    <Pricing/>
  </>
}