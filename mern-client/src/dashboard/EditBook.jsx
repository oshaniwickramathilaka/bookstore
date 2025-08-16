import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const EditBook = () => {
  const { id } = useParams();
  const bookCategory = ['Fiction', 'Science', 'History', 'Technology','Romance'];

  const [selectedBookCategory, setSelectedBookCategory] = useState(bookCategory[0]);
  const [formData, setFormData] = useState({
    bookTitle: '',
    authorName: '',
    imageUrl: '',
    bookDescription: '',
    bookPDFUrl: ''
  });

  useEffect(() => {
    fetch(`http://localhost:5000/book/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData({
          bookTitle: data.bookTitle,
          authorName: data.authorName,
          imageUrl: data.imageUrl,
          bookDescription: data.bookDescription,
          bookPDFUrl: data.bookPDFUrl
        });
        setSelectedBookCategory(data.category);
      })
      .catch(err => console.error("Error fetching book:", err));
  }, [id]);

  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookSubmit = (event) => {
    event.preventDefault();
    const updatedBook = {
      ...formData,
      category: selectedBookCategory
    };

    fetch(`http://localhost:5000/edit-book/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedBook)
    })
      .then(res => res.json())
      .then(data => {
        alert("Book updated successfully");
      })
      .catch(err => {
        console.error("Error updating book:", err);
        alert("Failed to update book");
      });
  };

  return (
   <div style={{
  maxWidth: '500px',
  margin: '40px auto',
  padding: '20px',
  border: '1px solid #ccc',
  borderRadius: '10px',
  backgroundColor: '#f9f9f9',
  fontFamily: 'Arial, sans-serif'
}}>
  <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Update Book</h2>
  <form onSubmit={handleBookSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
    
    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Book Title</label>
    <input
      type="text"
      name="bookTitle"
      value={formData.bookTitle}
      onChange={handleChange}
      required
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc'
      }}
    />

    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Author Name</label>
    <input
      type="text"
      name="authorName"
      value={formData.authorName}
      onChange={handleChange}
      required
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc'
      }}
    />

    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Book Image URL</label>
    <input
      type="text"
      name="imageUrl"
      value={formData.imageUrl}
      onChange={handleChange}
      required
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc'
      }}
    />

    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Book Category</label>
    <select
      value={selectedBookCategory}
      onChange={handleChangeSelectedValue}
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        backgroundColor: '#fff'
      }}
    >
      {bookCategory.map((category, i) => (
        <option key={i} value={category}>{category}</option>
      ))}
    </select>

    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Book Description</label>
    <input
      type="text"
      name="bookDescription"
      value={formData.bookDescription}
      onChange={handleChange}
      required
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc'
      }}
    />

    <label style={{ fontWeight: 'bold', marginBottom: '5px', color: '#555' }}>Book PDF URL</label>
    <input
      type="text"
      name="bookPDFUrl"
      value={formData.bookPDFUrl}
      onChange={handleChange}
      required
      style={{
        padding: '10px',
        fontSize: '14px',
        borderRadius: '5px',
        border: '1px solid #ccc'
      }}
    />

    <button
      type="submit"
      style={{
        padding: '12px',
        backgroundColor: '#4CAF50',
        color: '#fff',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginTop: '10px'
      }}
    >
      Edit Book
    </button>
  </form>
</div>

  );
};

export default EditBook;
