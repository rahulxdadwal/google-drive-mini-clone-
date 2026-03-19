const express= require('express');
const app = express();
const userRoutes = require('./routes/user.routes');
const morgan = require('morgan');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const indexRoutes = require('./routes/index.routes');



dotenv.config();
const connectdb = require('./config/Db');
connectdb();
app.use(morgan('dev'));
app.set('view engine', 'ejs');
app.use(cookieParser());


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', indexRoutes);
app.use('/user', userRoutes);

app.listen(3000);   