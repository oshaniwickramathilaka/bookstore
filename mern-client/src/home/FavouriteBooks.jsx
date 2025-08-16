import React,{useEffect,useState} from 'react'
import { data } from 'react-router-dom';
import BookCards from '../components/BookCards';

const FavouriteBooks = () => {
    const[books,setBooks]=useState([]);
    useEffect(()=>{
        fetch("http://localhost:5000/all-books").then(res=>res.json()).then(data=>setBooks(data.slice(0,6)))
    },[])
  return (
    <div>
      <BookCards books={books}headLine="Best Selling"/>
    </div>
  )
}

export default FavouriteBooks
