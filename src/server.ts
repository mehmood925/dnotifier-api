// const express = require('express');
import express from 'express';
import bodyParser from 'body-parser'
import env from 'dotenv'
import mongoose from 'mongoose'
// import { profileController } from './route/profile';
// import  './startup/index'
import startup from './startup/index.js'
//import startup from './startup/index.js';
//import startup from './startup/index'
// const env = require('dotenv');

import cacheServer from './model/cacheServer.js'
import cors from 'cors'

// const profileRoutes = require('./route/profile')+3



// import profileController from "../src/route/profile";
//import path from 'path';

env.config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(bodyParser.json());

const version = process.env.Version || "/api/v1";


startup(app);

// var cache = new cacheServer();
// cache.connectServer();
// cache.writeServer('user1',{Name:"Hamza"});
// console.log(cache.readServer('user1'));

console.log('connecting to database')

mongoose.connect('mongodb+srv://beta-user:cr1vVwuAhX1unaJK@cluster0.c1tbi1c.mongodb.net/dnotifier',
{
  //useNewUrlParser: true,
  //useFindAndModify: false,
  //useUnifiedTopology: true
});

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", function () {

  console.log("Connected successfully");
  app.listen(port, () => {
    console.log(`⚡️[server]: Server is running at https://localhost:${port}`);

  });
  
});




export default db;