import express from 'express';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
import bodyParser from 'body-parser';
import cors from 'cors';


//dburl
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'PassifyDB';
const app = express()

//port
const port = 3000

app.use(cors())
app.use(bodyParser.json())

app.get('/', async (req, res) => {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.find({}).toArray();
    console.log('Connected successfully to server');
    res.send(findResult)
})

//save all the passwords
app.post('/', async (req, res) => {
    const passwords = req.body
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const insertResult = await collection.insertOne(passwords);
    // console.log('Inserted documents =>', insertResult);
    res.send({success: true, Result: insertResult})
})

//Delete Passwords
app.delete('/', async (req, res) => {
    const passwords = req.body
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const deleteResult = await collection.deleteOne(passwords)
    // console.log('Inserted documents =>', insertResult);
    res.send({success: true, result: deleteResult})
})


app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})
