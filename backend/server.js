let express = require('express');
let cors=require('cors');
let bodyParser=require('body-parser');
require('dotenv').config();

let questionRoute=require('./route/queRoute');

let app=express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/question',questionRoute);

let PORT=process.env.PORT || 5000;
app.listen(PORT, ()=>console.log('server started'));