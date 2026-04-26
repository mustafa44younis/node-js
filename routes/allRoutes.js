
const express = require('express')
const { body, validationResult } = require('express-validator');
const router = express.Router()
const User = require("../models/customerSchema")


let moment = require('moment')
const userController = require("../controller/userController")
const authcontroller = require("../controller/authcontroller")

const { requireAuth } = require('../middleware/middleware');
const { checkIfUser } = require("../middleware/middleware")

const jwt = require('jsonwebtoken');



router.use(checkIfUser);

//------------
router.get("/", (req, res) => {

    res.render("welcome")

})

router.get("/login", authcontroller.get_login)

router.get("/signup", authcontroller.get_signup)


router.post('/signup', [
    // 1. التحقق من اسم المستخدم
    body('username')
        .trim()
        .isLength({ min: 3 }).withMessage('اسم المستخدم يجب أن يكون 3 أحرف على الأقل'),

    // 2. التحقق من البريد الإلكتروني (تنسيق صحيح)
    body('email')
        .isEmail().withMessage('يرجى إدخال بريد إلكتروني صحيح')
        .normalizeEmail(),

    // 3. التحقق من قوة كلمة المرور
    body('password')
        .trim()
        .isLength({ min: 6 }).withMessage('كلمة المرور يجب أن تحتوي على 6 أحرف على الأقل')
        .matches(/[A-Z]/).withMessage('كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل')
        .matches(/[a-z]/).withMessage('كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل')
        .matches(/\d/).withMessage('كلمة المرور يجب أن تحتوي على رقم واحد على الأقل')
        .matches(/[!@#$%^&*(),.?":{}|<>_\-]/).withMessage('كلمة المرور يجب أن تحتوي على رمز خاص واحد على الأقل'),

    // 4. التحقق من تأكيد كلمة المرور
    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('كلمتا المرور غير متطابقتين');
            }
            return true;
        })
],authcontroller.post_signup);


router.post("/login",authcontroller.post_login);
// ------------------------------------------------------------------
// زر logout 

// معالجة تسجيل الخروج
router.post('/logout', authcontroller.get_logout);

// router.get('/logout', (req, res) => {
// // مسح كوكي jwt
// res.clearCookie('jwt');
// // توجيه إلى صفحة تسجيل الدخول (أو welcome)
// res.redirect('/login');
// });
// -----------------------------------------------------------------

// Get request 

router.get('/home', requireAuth, userController.getAllUsers)
// result ===> object

router.get("/edit/:id", requireAuth, userController.renderEditPage)

router.get('/view/:id', requireAuth, userController.renderViewPage)
//-------------------------------------------------------------------

router.post("/search", userController.searchUsers)
//-------------------------------------------------------------------
// Delete Request 

router.delete("/user/:id", requireAuth, userController.deleteUser)

// ------------------------------------------------------------------
// Put Request 
router.put("/edit/:id", requireAuth, userController.updateUser)
// ------------------------------------------------------------------

module.exports = router

