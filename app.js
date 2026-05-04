const express = require("express")

const sequelize = require("./app/config/db");

require("./app/models/index")

const app = express()

app.use(express.json())



const productRouter = require("./app/routes/productRoute.js")

app.use(productRouter)





app.get("/",(req, res)=>{
    res.send("hello world")
})


const port = 3775

// Sync all models
sequelize.authenticate()
  .then(() => {
    console.log("Database is successfully connected.")
    app.listen(port, ()=> console.log("Running on port " + port ))
})
  .catch(err => console.error(" Error DBconnection :", err));


