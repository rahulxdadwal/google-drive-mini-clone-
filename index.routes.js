const express = require('express');
const router = express.Router();
const filemodel = require('../models/file.model');
const upload = require('../config/multer.config');
const authMiddleware = require('../middlewares/authe.js');
const firebase = require('../config/firebase.config');

router.get('/home', authMiddleware,async (req, res) => {
const userFiles= await filemodel.find({User: req.user.userId});

console.log(userFiles);
    res.render('home', { 
    files: userFiles });


});
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
    const newFile = await    filemodel.create({
        path: req.file.path,
        originalName: req.file.originalname,
        User: req.user.userId,
    });
    res.json({ message: 'File uploaded successfully',
         file: newFile });                     
}); 

router.get('/download/:path', authMiddleware, async (req, res) => {
    const loggedInUserId = req.user.userId;
    const path=req.params.path;

    const file = await filemodel.findOne({ path: path, User: loggedInUserId });

    if (!file) {
        return res.status(404).json({ message: 'File not found or access denied' });
    }

   const signedUrl = await firebase.storage().bucket().file(file.path).getSignedUrl({
        action: 'read',
        expires: Date.now() + 15 * 60 * 1000, // URL valid for 15 minutes
    });
    console.log(signedUrl[0]);
    res.redirect(signedUrl[0]);
});

module.exports = router;