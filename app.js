require('dotenv').config();

const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const app = express();
const server = createServer(app);
const io = new Server(server);

const port = 3000;

io.on('connection', (socket) => {
    console.log('User connected.');
    socket.on('chatMessage', (message) => {
        console.log('Recieved message : ', message);
        socket.emit('serverMessage', 'Message sent successfully !')        
    })
    socket.on('disconnect', () => {
        console.log('User disconnected.');
    })
})


// app.use('/favicon.ico', express.static('./public/assets/images/favicon.ico'));
app.use(express.json());
app.use(express.static('public'));


app.get('/rules', (request, response) => {
    response.send('Hese are the Rules of Usage !');
})

app.get('/contact', (request, response) => {
    response.send('Here is a contact page !');
})

const startServer = async () => {
    await connectDB;
    app.listen(port, () => {
        console.log('Server started on port 3000.');
    })
}
startServer();