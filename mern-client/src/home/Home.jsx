import React from 'react'
import Banner from '../components/Banner'

import FavouriteBooks from './FavouriteBooks'
import PromoBanner from './PromoBanner'
import PopularBooks from './popularBooks'
import MoreBooks from './MoreBooks'
import Review from './Review'
import { Link } from 'react-router-dom'



const Home = () => {
  return (
    <div>
      
      <Banner/>
      <FavouriteBooks/>
      <PopularBooks/>
      <PromoBanner/>
      <MoreBooks/>
      <Review/>
      
      
      
    </div>
    
  )
}

export default Home
