const mongoose = require("mongoose")
const express = require("express")
const cors = require("cors")
const userRoute = require("./route/userroute")
const categoryRoute = require("./route/categoryroute")
const productRoute = require("./route/productroute")
const orderRoute = require("./route/orderroute")
const cartRoute = require("./route/cartroute")


require("dotenv/config")

const app = express()

app.use(express.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send("home")
})

app.use("/api/user",userRoute)
app.use("/api/category",categoryRoute)
app.use("/api/product",productRoute)
app.use("/api/order",orderRoute)
app.use("/api/cart",cartRoute)

app.listen(process.env.PORT)

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
        
    } catch (error) {
        console.log(error.message);
    }
}

db()