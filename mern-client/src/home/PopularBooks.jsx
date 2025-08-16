import React from 'react'
import popularBooksImg from "../assets/favBook.jpg"
import { FaBold } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const PopularBooks = () => {
  return (
    <div style={{display:'flex', flexDirection:'row', backgroundColor:'lightgreen'}}>
    <div>
      <img src={popularBooksImg} alt=""/>
      
    </div>
    
    <div style={{paddingLeft:'100px'}}>
      <h2>Find your <span style={{color:'purple'}}>Favorite</span>Book</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, natus.<br></br> Autem fugit ipsum unde sit, accusantium iste excepturi amet aut impedit.<br></br> Perspiciatis eius nobis odio beatae voluptatibus minima sint. Aperiam.</p>
      <div  style={{display:'flex', flexDirection:'row'}}>
      <div>
        <h3>500+</h3>

        <p>Books</p>
      </div>
      <div style={{paddingLeft:'30px'}}>
        <h3>1000+</h3>
        <p>User Base</p>
      </div>
      </div>
      <Link to="/shop"><button style={{color:'white', backgroundColor:'purple', borderRadius:'5px', padding:'10px 20px'}}>Browse More</button></Link>
    </div>
    </div>
  )
}

export default PopularBooks
