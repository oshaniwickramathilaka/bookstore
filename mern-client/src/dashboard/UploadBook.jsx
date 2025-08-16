import React, { useState } from 'react';

const UploadBook = () => {
  const bookCategory = ['Fiction', 'Science', 'History', 'Technology'];
  const [selectedBookCategory, setSelectedBookCategory] = useState(bookCategory[0]);
  const [banner, setBanner] = useState(null); // { type: 'success' | 'error', message: string }

  const showBanner = (type, message) => {
    setBanner({ type, message });
    setTimeout(() => setBanner(null), 3000);
  };

  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

  const handleBookSubmit = (event) => {
    event.preventDefault();
    const form = event.target;

    const bookTitle = form.bookTitle.value;
    const authorName = form.authorName.value;
    const imageUrl = form.imageUrl.value;
    const category = selectedBookCategory;
    const bookDescription = form.bookDescription.value;
    const bookPDFUrl = form.bookPDFUrl.value;

    const bookObj = {
      bookTitle,
      authorName,
      imageUrl,
      category,
      bookDescription,
      bookPDFUrl
    };

    fetch('http://localhost:5000/upload-book', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(bookObj)
    })
      .then((res) => res.json())
      .then((data) => {
        showBanner('success', 'Book uploaded successfully!');
        form.reset(); // clear inputs
        setSelectedBookCategory(bookCategory[0]);
      })
      .catch((error) => {
        showBanner('error', 'Error uploading book: ' + error.message);
      });
  };

  // Inline styles
  const containerStyle = {
    maxWidth: '500px',
    margin: '40px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Arial, sans-serif'
  };

  const formGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyle = {
    marginBottom: '5px',
    fontWeight: 'bold'
  };

  const inputStyle = {
    padding: '8px',
    fontSize: '14px',
    borderRadius: '5px',
    border: '1px solid #ccc'
  };

  const buttonStyle = {
    padding: '10px',
    backgroundColor: 'lightgreen',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <div style={containerStyle}>
      {banner && (
        <div
          style={{
            backgroundColor:'white' ,
            color: banner.type === 'success' ? '#4CAF50' : '#f44336',
            padding: '10px',
            textAlign: 'center',
            fontWeight: 'bold',
            borderRadius: '4px',
            marginBottom: '15px'
          }}
        >
          {banner.message}
        </div>
      )}

      <h2 style={{ textAlign: 'center' }}>Upload Book</h2>
      <form onSubmit={handleBookSubmit}>
        <div style={formGroupStyle}>
          <label htmlFor="bookTitle" style={labelStyle}>
            Book Title
          </label>
          <input type="text" id="bookTitle" name="bookTitle" placeholder="Book Title" style={inputStyle} />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="authorName" style={labelStyle}>
            Author Name
          </label>
          <input type="text" id="authorName" name="authorName" placeholder="Author Name" style={inputStyle} />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="imageUrl" style={labelStyle}>
            Book Image URL
          </label>
          <input type="text" id="imageUrl" name="imageUrl" placeholder="Image URL" style={inputStyle} />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="bookCategory" style={labelStyle}>
            Book Category
          </label>
          <select
            id="bookCategory"
            name="bookCategory"
            value={selectedBookCategory}
            onChange={handleChangeSelectedValue}
            style={inputStyle}
          >
            {bookCategory.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="bookDescription" style={labelStyle}>
            Book Description
          </label>
          <input
            type="text"
            id="bookDescription"
            name="bookDescription"
            placeholder="Description"
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="bookPDFUrl" style={labelStyle}>
            Book PDF URL
          </label>
          <input type="text" id="bookPDFUrl" name="bookPDFUrl" placeholder="PDF URL" style={inputStyle} />
        </div>

        <div style={{ textAlign: 'center' }}>
          <button type="submit" style={buttonStyle}>
            Upload Book
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadBook;
