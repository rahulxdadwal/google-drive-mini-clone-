const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const firebase = require('./firebase.config');
const serviceAccount = require('../drive-3ecc9-firebase-adminsdk-fbsvc-78c49ecd57.json');



const storage = firebaseStorage({
credentials: firebase.credential.cert(serviceAccount),
bucketName: 'drive-3ecc9.firebasestorage.app',
unique: true,

});

const upload = multer({ storage: storage
 });

module.exports = upload;