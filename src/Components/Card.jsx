import React from 'react'
import { FaQuoteLeft, FaQuoteRight} from 'react-icons/fa';

const Card = (props) => {
    let reviews = props.reviews;
  return (
    <div className='flex flex-col md:relative text-center'>
        <div className='absolute top-[-7rem] z-[10] mx-auto'>
            <img 
                className='aspect-square rounded-full w-[140px] h-[140px] z-[25]'
                src={reviews.image}
            />
            <div className='w-[140px] h-[140px] rounded-full bg-violet-500 absolute top-[-6px] z-[-18] left-[10px]'>
            </div>
            
        </div>

        <div className='text-center mt-7 tracking-wider'>
            <p className='text-2xl font-bold capitalize'>{reviews.name}</p>
        </div>

        <div className='text-center mt-1'>
            <p className='text-sm text-violet-300 uppercase'>{reviews.job}</p>
        </div>

        <div className='text-violet-400 mx-auto mt-5'>
            <FaQuoteLeft></FaQuoteLeft>
        </div>

        <div className='text-center mt-4 text-slate-500'>
            {reviews.text}
        </div>

        <div className='text-violet-400 mx-auto mt-5'>
            <FaQuoteRight></FaQuoteRight>
        </div>
    </div> 
  )
}

export default Card