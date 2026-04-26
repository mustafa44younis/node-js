
const express = require('express')

const router = express.Router()
const User= require("../models/customerSchema")
const userController = require("../controller/userController")
let moment = require('moment')
const {requireAuth} = require('../middleware/middleware')

// ------------------------------------------


router.get("/user/add.html",requireAuth, userController.renderAddPage)
// Post Request
router.post("/user/add.html",requireAuth, userController.createUser)


module.exports = router