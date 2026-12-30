var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose=require('mongoose');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
require('dotenv').config()
var app = express();
const PORT=process.env.PORT
const MONGODBURL=process.env.MONGO_URL
const cors=require('cors');
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/crud', indexRouter);
app.use('/users', usersRouter);
app.use(cors({
  origin:['https://localhost:3000','http://localhost:5007'],
  methods:['POST','GET','UPDATE','DELETE'],
  credentials:true
}))
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
const dbconnection=async()=>{
  const dbconn=await mongoose.connect(`${MONGODBURL}`).then(()=>{
    console.log("Mongodb connected successfully");
  }).catch((err)=>{
    console.log(err);
  })
} 
dbconnection();
app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`)
})
module.exports = app;
