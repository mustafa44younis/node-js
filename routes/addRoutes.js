
const express = require('express')

const router = express.Router()
const User= require("../models/customerSchema")
const userController = require("../controller/userController")
let moment = require('moment')

// ------------------------------------------


router.get("/user/add.html",userController.renderAddPage)
// Post Request
router.post("/user/add.html", userController.createUser)


module.exports = router