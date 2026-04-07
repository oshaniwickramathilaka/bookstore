
import React,{useEffect,useState} from 'react'

import BookCards from '../components/BookCards';


const MoreBooks = () => {
    
    const[books,setBooks]=useState([]);
    useEffect(()=>{
        fetch("http://localhost:5000/all-books").then(res=>res.json()).then(data=>setBooks(data.slice(5,10)))
    },[])
  return (
    <div>
      <BookCards books={books}headLine="Top Picks"/>
    </div>
  )

}

export default MoreBooks
