const express = require('express');
const app = express();
const { https } = require('firebase-functions');
const { io } = require('(link unavailable)')();

app.get('/', (req, res) => {
  res.render('index');
});

io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on('open-chatbot', () => {
    console.log('opening chatbot popup');
    // render chatbot popup
  });

  socket.on('send-message', (message) => {
    console.log(`received message: ${message}`);
    // respond with a pre-defined response here
  });
});

exports.app = https.onRequest(app);