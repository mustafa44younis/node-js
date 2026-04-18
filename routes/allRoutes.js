
const express = require('express')

const router = express.Router()
const User= require("../models/customerSchema")

let moment = require('moment')
const userController= require("../controller/userController")
// Get request 

router.get('/',userController.getAllUsers)
// result ===> object




router.get("/edit/:id",userController.renderEditPage)

router.get('/view/:id',userController.renderViewPage )
//-------------------------------------------------------------------



router.post("/search",userController.searchUsers)
//-------------------------------------------------------------------
// Delete Request 

router.delete("/user/:id",userController.deleteUser)

// ------------------------------------------------------------------
// Put Request 
router.put("/edit/:id",userController.updateUser)
// ------------------------------------------------------------------

module.exports = router
