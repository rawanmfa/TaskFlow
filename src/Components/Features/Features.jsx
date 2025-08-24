import React, { useState } from 'react'
import click from '../../assets/images/click.gif'
import cursoradd from '../../assets/images/cursor-add.gif'
import hand from '../../assets/images/hand.png'
import select from '../../assets/images/select.gif'
import teamwork from '../../assets/images/teamwork.jpg'
import dashboard from '../../assets/images/dashboard.png'

export default function Features() {




  return <>
    <div className=' md:w-4/5 w-11/12 m-auto pb-20'>
      <h3 className=' footer-bg text-transparent bg-clip-text text-4xl font-extrabold text-center pt-16'>Some of our Features</h3>
      <div className=' pt-16 flex items-center justify-around pb-5 md:pb-0'>
        <div className=' flex flex-col'>
          <div className=' flex w-5/12'>
            <img src={click} alt="click" />
            <img src={select} alt="select" />
          </div>
          <div className=' flex w-5/12'>
            <img src={cursoradd} alt="cursor-add" />
            <img src={hand} alt="hand" />
          </div>
        </div>
        <div>
          <h3 className=' footer-bg text-transparent bg-clip-text md:text-3xl text-2xl font-bold mb-3'>Intuitive Drag-and-Drop Workflow:</h3>
          <p className=' md:text-lg font-sans font-normal'>Organize your tasks effortlessly with our intuitive drag-and-drop interface. Reorder priorities, move tasks between projects, and update statuses with a simple click and drag, making your workflow smoother than ever.</p>
        </div>
      </div>
      <div className=' flex items-center justify-around pb-5 md:pb-0'>
        <div className=' w-1/2'>
          <h3 className=' footer-bg text-transparent bg-clip-text md:text-3xl text-2xl font-bold mb-3'>Real-time Team Collaboration:</h3>
          <p className=' md:text-lg font-sans font-normal'>Stay perfectly synced with your team. TaskFlow provides real-time updates on task progress, comments, and assignments, ensuring everyone is on the same page and collaboration is seamless, no matter where you are.</p>
        </div>
        <img src={teamwork} alt="teamwork" className=' w-5/12' />
      </div>
      <div className=' flex items-center justify-between pb-5 md:pb-0'>
        <img src={dashboard} alt="teamwork" className=' w-[48%] rounded-3xl border-2' />
        <div className=' w-[48%]'>
          <h3 className=' footer-bg text-transparent bg-clip-text md:text-3xl text-2xl font-bold mb-3'>Customizable Dashboards & Reporting:</h3>
          <p className=' md:text-lg font-sans font-normal'>Gain deep insights into your productivity. Personalize your dashboard to view critical metrics at a glance and generate detailed reports to track individual and team performance, helping you identify trends and optimize your work processes.</p>
        </div>
      </div>
    </div>
    <hr />
  </>
}