// PA0303: connect MVC components; PA0308: mount student routes
const express = require('express');
const path = require('path');
const app = express();
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.use('/students',require('./routes/studentRoutes'));
app.get('/',(req,res)=>res.redirect('/students'));
app.listen(3000,'127.0.0.1',()=>console.log('Server running at http://localhost:3000 | Routing mode: '+(process.env.ROUTING_MODE === 'table' ? 'table' : 'metadata')));
