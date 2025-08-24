import React, { useState } from 'react'

export default function Footer() {

  const myEmail = "rawanmahmoudrm763711@gmail.com";
  const mailtoHref = `mailto:${myEmail}`;


  return <>

    <div className="flex items-center justify-evenly flex-col h-44 footer-bg bg-cover mt-10">
      <div className=' flex items-center justify-center gap-3 pt-4'>
        <div className=' w-9 h-9 bg-white rounded-full flex items-center justify-center'><i className="fa-brands fa-facebook-f footer-bg text-transparent bg-clip-text text-xl"></i></div>
        <div className=' w-9 h-9 bg-white rounded-full flex items-center justify-center'><i className="fa-brands fa-instagram footer-bg text-transparent bg-clip-text text-xl"></i></div>
        <div className=' w-9 h-9 bg-white rounded-full flex items-center justify-center'><i className="fa-brands fa-x-twitter footer-bg text-transparent bg-clip-text text-xl"></i></div>
        <div className=' w-9 h-9 bg-white rounded-full flex items-center justify-center'><i className="fa-brands fa-linkedin footer-bg text-transparent bg-clip-text text-xl"></i></div>
      </div>
      <div className=' text-white font-serif'>
        <a href={mailtoHref} target="_blank" rel="noopener noreferrer">Email</a> |
        <a href={"https://www.linkedin.com/in/rawan-mahmoud-223b71282/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"} target="_blank" rel="noopener noreferrer">LinkedIn</a> |
        <a href={"https://github.com/rawanmfa"} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <p className=' text-white font-sans'>Copy right © 2025 By Rawan Mahmoud</p>
    </div>

  </>
}