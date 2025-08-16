import React from 'react'
import { useLoaderData } from 'react-router-dom'

const SingleBook = () => {
  const{ bookTitle, imageUrl}=useLoaderData();

    

    
    

  return (
    <div>
       
       <img src={imageUrl} alt="" style={{
    width: '300px',
    height: 'auto',
    borderRadius: '10px'}}/>
       <h2>{bookTitle}</h2>
      
    </div>
  )
}

export default SingleBook
