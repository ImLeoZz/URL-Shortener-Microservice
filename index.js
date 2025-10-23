require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

// MIDDLEWARS to read req.body
app.use(express.json());      // for JSON
app.use(express.urlencoded({ extended: true })); //  form data

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

// import my app
const myApp = require('./myApp');
app.use(myApp);

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});