import React, { useState } from 'react'
import muslimwoman from '../../assets/images/muslim-woman.jpg'
import man from '../../assets/images/male.png'
import hijabwoman from '../../assets/images/hijab-woman.jpg'

export default function Reviews() {


  const reviews = [
    {
      name: "Rawan Mahmoud",
      title: "Full Stack Developer",
      date: "July 31, 2025",
      text: "The best task app I've used. Simple yet powerful.",
      img: muslimwoman
    },
    {
      name: "Yossif Mahmoud",
      title: "CTO, Tech Solutions",
      date: "September 2, 2024",
      text: "Absolutely essential for our workflow! TaskFlow has boosted our productivity by 30%.",
      img: man
    },
    {
      name: "Sama Mahmoud",
      title: "Product Manager",
      date: "March 3, 2024",
      text: "TaskFlow has revolutionized how my team manages projects. The intuitive interface and powerful features make collaboration a breeze!",
      img: hijabwoman
    }
  ];
  const [active, setActive] = useState(0);
  const goToPrev = () => {
    setActive((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setActive((prevIndex) =>
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setActive(index);
  };


  return <>

    <div className=' mt-16 md:w-4/5 w-11/12 m-auto pb-20'>
      <h3 className=' footer-bg text-transparent bg-clip-text md:text-4xl text-3xl font-extrabold text-center'>Reviews from our Customers</h3>

      <div className="relative md:w-3/4 w-full m-auto overflow-hidden rounded-lg shadow-2xl bg-white mt-10">
        <div className="relative h-64 flex justify-center items-center">
          {reviews.map((review, index) => (
            <article key={index} className={`absolute w-full h-full p-4 transition-opacity duration-700 ease-in-out transform scale-95 md:ms-24 ms-10
                  ${index === active ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
              <div class="flex items-center mb-4">
                <img class="w-16 h-16 me-4 rounded-full" src={review.img} alt={review.name} />
                <div class="font-medium">
                  <p>{review.name}</p>
                  <p class="block text-sm text-gray-500">{review.title}</p>
                </div>
              </div>
              <footer class="mb-5 text-sm text-gray-400">Reviewed on {review.date}</footer>
              <p class="mb-2 text-gray-600 ">"{review.text}"</p>
            </article>
          ))}
        </div>

        <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
          {reviews.map((_, index) => (
            <button key={index} type="button" className={`w-3 h-3 rounded-full ${index === active ? 'bg-indigo-600' : 'bg-gray-400'}`}
              aria-current={index === active} aria-label={`Slide ${index + 1}`} onClick={() => goToSlide(index)}></button>))}
        </div>

        <button type="button" className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer" onClick={goToPrev} aria-label="Previous">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
            <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4" />
            </svg>
          </span>
        </button>
        <button type="button" className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer" onClick={goToNext} aria-label="Next">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
            <svg className="w-4 h-4 text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
            </svg>
          </span>
        </button>
      </div>
    </div>
    <hr />

  </>
}