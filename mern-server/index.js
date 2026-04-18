const express = require('express')
const app= express()
const port =process.env.PORT || 5000;
const cors = require('cors')

//mongodb password- ynyzWnsezdrihPs7
//middlewareC
app.use(cors());
app.use(express.json());
//const { ObjectId } = require('mongodb');


//connection string
//mongo password S9bXF18S8wxPcC00

const { MongoClient,ObjectId, ServerApiVersion } = require('mongodb');
const uri = "mongodb://mern-bookstore:S9bXF18S8wxPcC00@ac-mv0kvy2-shard-00-00.jo0lbde.mongodb.net:27017,ac-mv0kvy2-shard-00-01.jo0lbde.mongodb.net:27017,ac-mv0kvy2-shard-00-02.jo0lbde.mongodb.net:27017/?ssl=true&replicaSet=atlas-fu3ade-shard-0&authSource=admin&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const bookCollection=client.db("BookInventory").collection("books");
    // Send a ping to confirm a successful connection
    //await client.db("admin").command({ ping: 1 });
    






    //insert a book to db,post tocollection
    app.post("/upload-book",async(req, res)=>{
        const data = req.body;
        const result= await bookCollection.insertOne(data);
        res.send(result);

    });

    //get books
    app.get("/all-books",async(req,res)=>{
      const books=bookCollection.find();
      const result=await books.toArray();
      res.send(result);
    });

    //update book data : patch or update methods
    app.patch("/edit-book/:id", async (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;

  const filter = { _id: new ObjectId(id) };
  const updateDoc = { $set: updatedData };

  try {
    const result = await bookCollection.updateOne(filter, updateDoc);
    res.send(result);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to update book" });
  }
});

  
    //delete a book
    app.delete("/book/:id",async(req,res)=>{
      const id=req.params.id;
      const filter={_id:new ObjectId(id)};
      const result=await bookCollection.deleteOne(filter);
      res.send(result);
    })

    //find by category
     app.get("/books",async(req,res)=>{
      let query ={};
      if(req.query?.category){
        query={category:req.query.category}
      }
      const result=await bookCollection.find(query).toArray();
      res.send(result);
    })
    
/*get sinGLE BOOK*/
app.get("/book/:id",async(req,res)=>{
  const id=req.params.id;
  const filter={_id:new ObjectId(id)};
  const result=await bookCollection.findOne(filter);
  res.send(result);

})
app.listen(port,()=>{
    console.log(`example app listenInG on port ${port}`)
})
    



    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // client.close();
  }
}
run().catch(console.dir);
    


