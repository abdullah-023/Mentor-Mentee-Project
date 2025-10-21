const express = require("express");
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser')
const cors = require('cors');

const corsConfig = {
   origin: "*",
   credentials: true,
   methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
   allowedHeaders: ["Content-Type", "Authorization"],
}
app.use(cors(corsConfig));
app.options("*", cors(corsConfig));
app.use(bodyParser.json());

mongoose.connect('mongodb+srv://abdullah25:Knowledge%3D7%25@cluster0.4koj3nu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
   .then(() => {
      console.log("Database connected successfully.");
   }).catch((err) => {
      console.log(`could not connect to the database!\n`, err._messege);
   });


// Importing  files from another folder
const mentorRoute = require('./routes/mentor');
const menteeRoute = require('./routes/mentee');
const homeRoute = require('./routes/test')

app.use('/mentor', mentorRoute);
app.use('/mentee', menteeRoute);
app.use('/', homeRoute);


app.use("*", (req, res) => {
   res.status(400).json({
      msg: "Bad Request. Not defined by CORS"
   })
});


module.exports = app;