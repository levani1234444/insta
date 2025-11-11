const express = require('express');
const dotenv = require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
const appRouter = require('./route/Data.Route');

const app = express();
app.use(express.json());
app.use(cors())
app.use('/data', appRouter);

mongoose.connect("mongodb+srv://alaniadachi0_db_user:QZvDl47bBl8ucJc9@instagram.qvmjjzb.mongodb.net/?appName=instagram")
    .then(() => {
        app.listen(3000, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    })
    .catch(err => console.log(err));
