const {getCart,postCart,updateCart,deleteCart} = require("../controller/cartcontroller")
const admin = require("../middleware/admin")
const auth = require("../middleware/auth")

const route = require("express").Router()

route.get("/",getCart)
route.post("/",[auth,admin],postCart)
route.put("/:id",[auth,admin],updateCart)
route.delete("/:id",[auth,admin],deleteCart)

module.exports = route