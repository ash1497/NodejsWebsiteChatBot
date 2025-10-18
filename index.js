// index.js (Cloud Function)
const express = require('express');
const app = express();
const { https } = require('firebase-functions');
const path = require('path');
const PORT = process.env.PORT || 3000;


app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/chatbot', (req, res) => {
  res.sendFile(path.join(__dirname, 'chatbot.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

//exports.app = https.onRequest(app);
