const express = require('express');
const app = express.Router();
const dns = require('dns');

let total = 1;
const urlStorage = {};

app.post('/api/shorturl', (req, res) => {

    const url = req.body.url;
    const regex = /^https?:\/\/([^\/]+)/;
    const match = url.match(regex);
    
    if (!match) {
        return res.json({ error: 'invalid url' });
    }

    const short_url = total;

    urlStorage[short_url] = url;
    total++;

    res.json({
        original_url: url,
        short_url: short_url
    });
});

app.get('/api/shorturl/:short_url', (req, res) => {
    const short_url = req.params.short_url;
    const original_url = urlStorage[short_url];

    if (original_url) {
        res.redirect(original_url);
    } else {
        res.json({error: 'invalid url'});
    }
});

module.exports = app;