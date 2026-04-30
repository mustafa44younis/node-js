
const express = require('express')
const { body, validationResult } = require('express-validator');
const router = express.Router()

const AuthUser = require("../models/authUser")
const jwt = require('jsonwebtoken');

let moment = require('moment')
const userController = require("../controller/userController")
const authcontroller = require("../controller/authcontroller")

const { requireAuth } = require('../middleware/middleware');
const { checkIfUser } = require("../middleware/middleware")

const multer  = require('multer')
const upload = multer({storage: multer.diskStorage({})});

// Require the Cloudinary library
const cloudinary = require('cloudinary').v2

   cloudinary.config({ 
        cloud_name: process.env.cloud_name , 
        api_key: process.env.api_key, 
        api_secret: process.env.api_secret // Click 'View API Keys' above to copy your API secret
    });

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

// -----------------------------------------------------------------
router.post('/upload-profile', upload.single('avatar'), function (req, res, next) {
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any

  console.log(req.file)

  cloudinary.uploader.upload ( req.file.path, async (error, result)=>{
    console.log("================================================")
    
    if(result){
        const decoded = jwt.verify(req.cookies.jwt, process.env.JWTSECRET_KEY);
       const avatar = await AuthUser.updateOne({_id : decoded.id},{profileImage : result.secure_url})
       res.redirect("/home")
    }
    
  
});
})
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

