const express = require("express");
const mongoose = require("mongoose");
const path = require('path');
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err)); 

const userSchema = new mongoose.Schema({
  user_name: String
});

const Users = mongoose.model("Member", userSchema);
  
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Login.html'))
});

app.post('/post', async (req, res) => {
  try {
    const { user_name } = req.body;
    const user = new Users({ user_name });
    await user.save();

    console.log("Saved:", user);

    res.redirect('/groupchat');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error saving user: ' + err.message);
  }
});

app.get('/groupchat', (req, res) => {
  res.sendFile(path.join(__dirname, 'GroupChat.html'));
});

app.listen(5000, () => console.log("Server running on port 5000"));