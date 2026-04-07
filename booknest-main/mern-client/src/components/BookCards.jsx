import React from 'react'
import {Swiper,SwiperSlide} from 'swiper/react'
import { Pagination } from "swiper/modules";

import "swiper/css"
import "swiper/css/pagination"
import { Link } from 'react-router-dom';
import { FaCartShopping } from 'react-icons/fa6';

const BookCards = ({headLine,books}) => {
  return (
    <div>
        <h2>{headLine}</h2>
        <div>
            <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        
        {
            books.map(book=><SwiperSlide key={book._id}>
                <Link to={`/book/${book._id}`}>
                <div>
                    <img src={book.imageUrl} alt="" style={{ width: '100%', height: '350px', objectFit: 'cover' }}/>
                    <div><FaCartShopping style={{color:'purple'}}/></div>
                </div>
                 </Link>

                <div>
                    <h3 >{book.bookTitle} </h3>
                    <p>{book.authorName}</p>
                </div>
                <div>
                  <p>$20</p>
                </div>
                 </SwiperSlide>)
        }
       
      </Swiper>
            
        </div>
      
    </div>
  )
}

export default BookCards
