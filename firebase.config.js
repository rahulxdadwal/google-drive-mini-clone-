const Firebase=require('firebase-admin');

const serviceAccount = require('../drive-3ecc9-firebase-adminsdk-fbsvc-78c49ecd57.json');

const firebase = Firebase.initializeApp({
    credential: Firebase.credential.cert(serviceAccount),
    storageBucket: 'drive-3ecc9.firebasestorage.app'
});

module.exports = Firebase;
