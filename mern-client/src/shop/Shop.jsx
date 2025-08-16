import React, { useEffect, useState } from 'react'
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Container
} from '@mui/material';



const Shop = () => {
  const[books,setBooks]=useState([]);
  useEffect(()=>{
    fetch("http://localhost:5000/all-books").then(res=>res.json()).then(data=>setBooks(data))
  },[])
  return (
    <Container>
      <h2>All Books are Here</h2>
      <Grid container spacing={14}>
        {
         
          books.map(book => ( <Grid item key={book.id} xs={12} sm={6} md={4}>
            <Card style={{ width:'300px', height: '100%', display: 'flex', flexDirection:'column' }}>
              <CardMedia 
                component="img"
                image={book.imageUrl}
                alt={book.title}
                style={{ width:'200px', height: '300px', objectFit: 'cover'}}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {book.title}
                </Typography>
                <Typography color="textSecondary">{book.price}</Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" color="secondary">
                  Buy Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
          )
          
        )}
       
     
      </Grid>
  

</Container>

  )}
export default Shop
