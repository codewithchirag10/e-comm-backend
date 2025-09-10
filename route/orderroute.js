const {getOrder,postOrder,updateOrder,deleteOrder} = require("../controller/ordercontroller")
const auth = require("../middleware/auth")

const route =  require("express").Router()

route.get("/",getOrder)
route.post("/",auth,postOrder)
route.put("/:id",auth,updateOrder)
route.delete("/:id",auth,deleteOrder)

module.exports = route