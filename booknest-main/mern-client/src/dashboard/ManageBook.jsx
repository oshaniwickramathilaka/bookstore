import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const tableContainerStyle = {
  overflowX: 'auto',
  margin: '20px',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

const thStyle = {
  padding: '12px',
  textAlign: 'left',
  backgroundColor: '#f2f2f2',
  borderBottom: '2px solid #ddd',
};

const tdStyle = {
  padding: '12px',
  borderBottom: '1px solid #ddd',
};

const editLinkStyle = {
  color: 'purple',
  textDecoration: 'none',
  fontWeight: '500',
};

const ManageBook = () => {
  const[allBooks,setAllBooks]=useState([])
  useEffect(()=>{
    fetch("http://localhost:5000/all-books").then(res=>res.json()).then(data=>setAllBooks(data))


  },[])
  //delete books
  const handleDelete=(id)=>{
    console.log(id)
     fetch(`http://localhost:5000/book/${id}`,{
      method:"DELETE",
     }).then(res=>res.json()).then((data)=>{
      alert("book is deleted successfully")
       //setAllBooks(prevBooks => prevBooks.filter(book => book._id !== id))
      setAllBooks(data)
     }
    
    )





  }
  return (
    <div>
      <h2>Manage Books </h2>
       <div style={tableContainerStyle}>
        
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>No</th>
            <th style={thStyle}>Book Name</th>
            <th style={thStyle}>Author Name</th>
            <th style={thStyle}>Category</th>
           
            <th style={thStyle}><span style={{ display: 'none' }}>Edit</span></th>
          </tr>
        </thead>
        <tbody>
          {
           
            allBooks.map((book,index)=>(
              
          
          <tr  key={book._id} style={{ backgroundColor: '#fff' }}>
            <td style={tdStyle}><strong>{index+1}</strong></td>
            <td style={tdStyle}>{book.bookTitle}</td>
            <td style={tdStyle}>{book.authorName}</td>
            <td style={tdStyle}>{book.category}</td>
            <td style={tdStyle}>
              <div>

              <Link to={`/dashboard/edit-books/${book._id}`}>Edit
              </Link>
              <button style={{
              ...editLinkStyle,
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              padding: 0,
              paddingLeft:'30px'
            }}
            onClick={() => handleDelete(book._id)}>DELETE</button>
              </div>
              
            </td>
          </tr>
            ))}
          <tr style={{ backgroundColor: '#fff' }}>
            <td >
            
            </td>
          </tr>
          
         
        </tbody>
      </table>
    </div>
      
    </div>
  )
}

export default ManageBook
