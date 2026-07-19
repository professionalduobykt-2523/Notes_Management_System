const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { text } = require("stream/consumers");
const app = express()
const port = 3000

app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));



//Connect To the MongoDB

mongoose.connect(
  "mongodb+srv://rakhi57776_db_user:7835812188@cluster0.fgcgb6v.mongodb.net/Data_Store?retryWrites=true&w=majority&appName=Cluster0"
)

  .then(() => {
    console.log("✅ MongoDB Atlas Connected Successfully")
  })
  .catch((err) => {
    console.log("❌ Connection Error:", err)
  })



//Create Schema

const NotesSchema = new mongoose.Schema({

  date: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  }
})

const notes = mongoose.model("notes", NotesSchema)



/*------------------------------------------------------------------
                        ROUTERS
-------------------------------------------------------------------*/




//GET ROUTE


app.get('/record', async (req, res) => {
  res.send(await notes.find())

})


//POST ROUTE

app.post('/record', async (req, res) => {

  const date = req.body.date;
  const text = req.body.text;

  const obj = new notes({
    date,
    text
  })

  await obj.save()
  res.json(obj);

})



//GET ROUTE

app.get('/record/:date', async (req, res) => {
  const data = await notes.find({date: req.params.date})


  if (data.length === 0) {
    res.status(404).send({ message: "Data Not Found" })
  }

  else {
    res.send(data);

  }
})


//PUT ROUTE


app.put('/record/:edit', async (req, res) => {

  const Edit = await notes.findByIdAndUpdate(req.params.edit, {

    date: req.body.date,
    text: req.body.text

  })

  res.send(Edit);

})


//DELETE ROUTE



app.delete('/record/:delete', async (req, res) => {

  const Del = await notes.findByIdAndDelete(req.params.delete)

  res.send({ message: "Deleted Successfully" })

})



app.listen(port, () => {
  console.log(`server start http://localhost:${port}`)
})