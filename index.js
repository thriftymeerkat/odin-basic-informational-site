const express = require("express");
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => 
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
);

app.get("/index", (req, res) => 
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
);

app.get("/about", (req, res) => 
  res.sendFile(path.join(__dirname, 'views', 'about.html'))
);

app.get("/contact-me", (req, res) => 
  res.sendFile(path.join(__dirname, 'views', 'contact-me.html'))
);

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'))
});

const PORT = 8080;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});