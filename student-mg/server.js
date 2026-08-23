const express = require("express");
const app = express();

app.listen(300,() => {
    console.log("Server is running on port 3000");
});

// const fs = require("fs");
// fs.writeFileSync("student.txt","Rajni-BCA");

// console.log("File created!");