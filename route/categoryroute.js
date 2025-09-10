const {getCategory,postCategory,updateCategory,deleteCategory} = require("../controller/categorycontroller")
const admin = require("../middleware/admin")
const auth = require("../middleware/auth")

const route = require("express").Router()

route.get("/",getCategory)
route.post("/",[auth,admin],postCategory)
route.put("/:id",[auth,admin],updateCategory)
route.delete("/:id",[auth,admin],deleteCategory)

module.exports = route