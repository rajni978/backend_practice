require ("dotenv").config();
const express = require("express");
const app = express();

app.get("/fun-fact",(req,res) => {
    const topic = req.query.topic;

    res.json ({
        message:`you requested for fun fact about ${topic}`
    });
});

app.listen(3000,() => {
    console.log("server is running on 3000")
})

console.log(process.env.MY_NAME)