require('dotenv').config()
const express = require('express');
const proxy = require('express-http-proxy');
const app = express();
const port = process.env.PORT;

app.use("/api/auth",proxy(process.env.AUTH_SERVICE))
app.use("/api/notes",proxy(process.env.NOTE_SERVICE))

app.listen(port, () => {
  console.log(`Gateway service is listening on port ${port}`);
});