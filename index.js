const express = require("express");
const mongoose = require("mongoose");
const path = require('path');
const cors = require("cors");
require("dotenv").config();

const http = require('http');
const { Server } = require('socket.io');

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'client')));

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

const userSchema = new mongoose.Schema({ user_name: String });
const Users = mongoose.model("Member", userSchema);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'Login.html'));
});

app.post('/post', async (req, res) => {
    try {
        const { user_name } = req.body;
        const user = new Users({ user_name });
        await user.save();
        res.redirect(`/groupchat?username=${user_name}`);
    } catch (err) {
        res.status(500).send('Error saving user: ' + err.message);
    }
});

app.get('/groupchat', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'GroupChat.html'));
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

   socket.on('message', (data) => {
    io.emit('message', {
        user: data.user,
        text: data.text
    });
});

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

server.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});