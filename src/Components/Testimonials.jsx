import React from 'react'
import Card from './Card';
import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonials = (props) => {
  let reviews = props.reviews;
  const [index, setIndex] = useState(0)

  function leftShiftHandler(){
      if(index-1 < 0){
        setIndex(reviews.length - 1);
      } else{
        setIndex(index-1);
      }
  }

  function rightShiftHandler(){
      if(index+1 >= reviews.length){
        setIndex(0);
      } else{
        setIndex(index+1);
      }
  }

  function surpriseHandler(){
      setIndex(Math.floor(Math.random() * reviews.length));
  }
  
  return (
    <div className='flex flex-col md:relative text-center w-[85vw] md:w-[700px] bg-white justify-center items-center mt-10 p-10 transition-all duration-700 hover:shadow-2xl rounded-3xl'>
      <Card reviews={reviews[index]}></Card>

      <div className='flex text-center mx-auto text-3xl mt-5 gap-3 font-bold text-violet-400'>
        <button 
                onClick={leftShiftHandler}
                className='hover:text-violet-500 cursor-pointer'><FiChevronLeft></FiChevronLeft></button>
        <button 
                onClick={rightShiftHandler}
                className='hover:text-violet-500 cursor-pointer'><FiChevronRight></FiChevronRight></button>
      </div>
      <div>
        <button 
                onClick={surpriseHandler}
                className='bg-violet-400 hover:bg-violet-500 mt-5 trsnsition-all duration-200 cursor-pointer px-10 py-2 rounded-2xl font-bold text-white text-[18px]'>Suprise me</button>
      </div>
    </div>

  )
}

export default Testimonials