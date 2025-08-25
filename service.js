const express = require("express");

const {sample,sample2} = require('./index');

sample();
sample2();

const app = express();

const port = 3000;

app.use('/',(req,res,next)=>{
    console.log("Middleware executed");
    next();
})

app.get('/',(req,res)=>{
    console.log("Hello world from Express");
    res.send("Hello world from Express");
})

app.use(express.json());

app.get('/home',(req,res)=>{
    console.log("Hello world from home Express");
    res.send("Hello world from home Express");
})

app.listen(port,()=>{
   console.log(`server is running on http://localhost:${port}`);
})