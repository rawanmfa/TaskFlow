import React, { useState } from 'react'
import Reviews from '../Reviews/Reviews';

export default function Pricing() {

  const pricingOptions = [
    {
      plan: "Free plan",
      price: "0",
      description: "Perfect for individuals getting started with task management.",
      allowedfeatures: [
        "Unlimited tasks",
        "1 user",
        "Basic project boards",
        "Standard support",
      ],
      notallowedfeatures: [
        "Advanced collaboration tools",
        "Customizable dashboards",
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      buttonText: "Choose plan"
    },
    {
      plan: "Pro plan",
      price: "9",
      description: "For professionals and small teams that need advanced features.",
      allowedfeatures: [
        "Unlimited tasks",
        "Up to 5 users",
        "Basic project boards",
        "Priority support",
        "Advanced collaboration tools",
        "Customizable dashboards",
      ],
      notallowedfeatures: [
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      buttonText: "Choose plan"
    },
    {
      plan: "Team plan",
      price: "29",
      description: "The ultimate solution for growing teams and businesses.",
      allowedfeatures: [
        "Unlimited tasks",
        "Unlimited users",
        "Basic project boards",
        "Priority support",
        "Advanced collaboration tools",
        "Customizable dashboards",
        "Dedicated account manager",
        "Advanced analytics & reporting",
        "Integrations with other apps",
      ],
      notallowedfeatures: [
      ],
      buttonText: "Choose plan"
    },
  ];


  return <>

    <div className='mt-16 w-4/5 m-auto pb-8'>
      <h3 className=' footer-bg text-transparent bg-clip-text text-4xl font-extrabold text-center mb-10'>TaskFlow Plans</h3>
      <div className='flex flex-col md:flex-row md:gap-0 gap-8 justify-between'>
        {pricingOptions.map((option, index) => (
          <div className="w-10/12 m-auto max-w-sm p-4 bg-white border border-gray-200 rounded-xl shadow-xl sm:p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105" key={index}>
            <h5 className="mb-3 text-2xl font-bold text-gray-600">{option.plan}</h5>
            <div className="flex items-baseline text-gray-900">
              <span className="text-3xl font-semibold">$</span>
              <span className="text-5xl font-extrabold tracking-tight">{option.price}</span>
              <span className="ms-1 text-xl font-normal text-gray-500">/month</span>
            </div>
            <ul role="list" className="space-y-5 my-7">
              {option.allowedfeatures.map((afeature, afeatureIndex) => (
              <li className="flex items-center" key={afeatureIndex}>
                <svg className="shrink-0 w-4 h-4 text-blue-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                </svg>
                <span className="text-base font-normal leading-tight text-gray-500 ms-3">{afeature}</span>
              </li>))}
              {option.notallowedfeatures.map((notafeature, notafeatureIndex) => (
                <li className="flex items-center" key={notafeatureIndex}>
                  <svg className="shrink-0 w-4 h-4 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                  </svg>
                  <span className="text-base font-normal leading-tight text-gray-500 ms-3 line-through">{notafeature}</span>
                </li>))}
              </ul>
            <button type="button" className="text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-base px-5 py-2.5 inline-flex justify-center w-full text-center me-2 mb-2">{option.buttonText}</button>
          </div>
        ))}
      </div>
    </div>
  </>
}