var express = require('express');
var app = express();
var session=require('express-session');
var fileupload=require('express-fileupload');
var path=require('path');


// middelware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(fileupload());
app.use(session({
    secret:'mysecrate',
    resave:false,
    saveUninitialized:true,
}))



var web = require('./routes/web.js');
var admin = require('./routes/admin.js');

app.use('/', web);
app.use('/admin', admin);

app.listen(3000);