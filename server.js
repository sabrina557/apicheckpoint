const express = require('express');
require('dotenv').config();
const app = express();
const User = require('./model/User');

app.use(express.json());

// Connect to the database
const connectDB = require('./config/connectDB');
connectDB();

//Routes
app.get('/test', (req, res) => {
    res.send('API is working properly');
});

app.use('/api/users', require('./routes/user.route'));
const port = process.env.PORT || 5000;
app.listen(port, (err) => {
    err ? console.error(err) : console.log(`Server is running on port ${port}`);
});
