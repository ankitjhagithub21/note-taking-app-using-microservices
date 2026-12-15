require('dotenv').config()
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors')
const cookieParser = require('cookie-parser')
const noteRoute = require("./routes/note.route")

const app = express();
const port = process.env.PORT;

app.use(express.json())
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))
app.use(cookieParser())

app.use("/", noteRoute)

app.listen(port, () => {
  console.log(`Auth Service listening on port ${port}`);
  connectDB()
});