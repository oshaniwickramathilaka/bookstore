import React from 'react'
import { Swiper,SwiperSlide } from 'swiper/react'
import { Pagination } from "swiper/modules"

import "swiper/css"
import "swiper/css/pagination"

import { FaStar } from 'react-icons/fa6'


const Review = () => {
  return (
    <div>
        <h2 style={{textAlign:'center'}}>Our Customers</h2>
         <div>
            <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        
               <SwiperSlide>
                <div>
                    <div style={{color:'#0a7a65'}}>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora aperiam rerum officia
                           repellat commodi quod, vero eveniet enim alias, blanditiis, repellendus optio quae doloribus harum!</p>
                        <h5>Rose Perera</h5>
                    </div>
                </div>

            
               </SwiperSlide>
               <SwiperSlide>
                <div>
                    <div style={{color:'#0a7a65'}}>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                        
                    </div>
                    <div>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora aperiam rerum officia
                           repellat commodi quod, vero eveniet enim alias, blanditiis, repellendus optio quae doloribus harum!</p>
                        <h5>Rose Perera</h5>
                    </div>
                </div>
               </SwiperSlide>
               <SwiperSlide><div>
                    <div style={{color:'#0a7a65'}}>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora aperiam rerum officia
                           repellat commodi quod, vero eveniet enim alias, blanditiis, repellendus optio quae doloribus harum!</p>
                        <h5>Rose Perera</h5>
                    </div>
                </div>
                </SwiperSlide>
                <SwiperSlide>
                <div>
                    <div style={{color:'#0a7a65'}}>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                        <FaStar/>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora aperiam rerum officia
                           repellat commodi quod, vero eveniet enim alias, blanditiis, repellendus optio quae doloribus harum!</p>
                        <h5>Rose Perera</h5>
                    </div>
                </div>
                </SwiperSlide>
               

        
       
      </Swiper>
            
        </div>
      
      
    </div>
  )
}

export default Review
