const express = require('express');
const User = require('../modules/app');
const appRouter = express.Router();

appRouter.post('/', async (req, res) =>{
    const result = req.body;
    const {email, password} = result;

    const userData = await User.create({
        email: email,
        password: password
    })

    res.send('send')

});

module.exports = appRouter;
