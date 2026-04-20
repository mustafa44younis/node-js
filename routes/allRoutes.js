
const express = require('express')

const router = express.Router()
const User = require("../models/customerSchema")

let moment = require('moment')
const userController = require("../controller/userController")


//------------
router.get("/", (req, res) => {
    res.render("welcome")

})

router.get("/login", (req, res) => {
    res.render("auth/login")

})

router.get("/signup", (req, res) => {
    res.render("auth/signup")

})













// Get request 

router.get('/home', userController.getAllUsers)
// result ===> object




router.get("/edit/:id", userController.renderEditPage)

router.get('/view/:id', userController.renderViewPage)
//-------------------------------------------------------------------



router.post("/search", userController.searchUsers)
//-------------------------------------------------------------------
// Delete Request 

router.delete("/user/:id", userController.deleteUser)

// ------------------------------------------------------------------
// Put Request 
router.put("/edit/:id", userController.updateUser)
// ------------------------------------------------------------------

module.exports = router
