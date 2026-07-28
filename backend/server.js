const express = require("express");

const fs = require("fs");

const app = express();

const PORT = 3000;

app.use((req,res,next)=>{

    res.header("Access-Control-Allow-Origin","*");

    next();

});

app.get("/questions",(req,res)=>{

    fs.readFile("questions.json","utf8",(err,data)=>{

        if(err){

            return res.status(500).send("Error");

        }

        res.json(JSON.parse(data));

    });

});

app.listen(PORT,()=>{

    console.log("Server running on http://localhost:3000");

});