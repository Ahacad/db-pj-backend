const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const mountRoutes = require('./routes');

const app = express();

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
);

app.use((_, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'content-type,xfilecategory,xfilename,xfilesize',
  );
  next();
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API routes
mountRoutes(app);

// Serve index.html for root route
app.get('/', (_, resp) => {
  resp.sendFile(path.join(__dirname, 'public', 'index.html'));
});

module.exports = app;
