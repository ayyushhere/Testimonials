import React from 'react'
import { FaQuoteLeft, FaQuoteRight} from 'react-icons/fa';

const Card = (props) => {
    let reviews = props.reviews;
  return (
    <div>
        <div>
            <img src={reviews.image}/>
        </div>

        <div>
            <p>{reviews.name}</p>

        </div>

        <div>
            <p>{reviews.job}</p>
        </div>

        <div>
            <FaQuoteLeft></FaQuoteLeft>
        </div>

        <div>
            {reviews.text}
        </div>

        <div>
            <FaQuoteRight></FaQuoteRight>
        </div>

        <div>
            <button>+</button>
            <button>*</button>
            <button>Suprise me</button>
        </div>
    </div> 
  )
}

export default Card