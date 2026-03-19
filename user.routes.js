const express = require('express');
const router= express.Router();
const { body, validationResult} = require('express-validator');
const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); 


router.get('/profile', (req, res) => {
    res.send('User Profile');
});

router.get('/register', (req, res) => {
    res.render('register');
    
});
router.post('/register', 
    body('email').trim().isEmail(), 
    body('password').trim().isLength({ min: 5 }),
    body('username').trim().isLength({ min: 2, max: 100 }),

    async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      
        return res.status(400).json(
            { errors: errors.array(),
            message: 'Invalid data provided'
         });
    }
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username,
        email,
        password: hashedPassword
    });
    res.json(newUser);
});
router.get('/login', (req, res) => {
    res.render('login');
});
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username: username });

    if (!user) {
        return  res.status(400).json({ message: 'Invalid username or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign({ userId: user._id,
        username: user.username,
        email:user.email },process.env.JWT_SECRET, { expiresIn: '1h' });
        
    res.cookie('token', token, { httpOnly: true });
    res.json({ token , message: 'Login successful' });

});

module.exports = router;