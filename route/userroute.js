const{getUser,postUser,updateUser,deleteUser,loginUser,} = require("../controller/usercontroller")

const route = require("express").Router()

route.post("/",postUser)
route.post("/login",loginUser)
route.get("/",getUser)
route.put("/:id",updateUser)
route.delete("/:id",deleteUser)


module.exports = route