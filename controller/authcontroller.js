
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt')
const AuthUser = require("../models/authUser")

const jwt = require('jsonwebtoken');

const get_logout= (req, res) => {
    // مسح كوكي jwt
    res.clearCookie('jwt');
    // توجيه إلى صفحة تسجيل الدخول (أو welcome)
    res.redirect('/');
}
//_________________________________________________________
const get_login = (req, res) => {
        res.render("auth/login")

    }

// _________________________________________________________

const get_signup= (req, res) => {
    res.render("auth/signup")

}
// _________________________________________________________

const post_signup =  async (req, res) => {
    // استخراج الأخطاء من المدخلات
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // تحويل الأخطاء إلى مصفوفة من الرسائل
        const errorMessages = errors.array().map(err => err.msg);
        return res.render('auth/signup', {
            errors: errorMessages,    // نرسل مصفوفة الأخطاء
            oldUsername: req.body.username,
            oldEmail: req.body.email
        });
    }

    const { username, email, password } = req.body;

    try {
        // 5. فحص هل البريد الإلكتروني موجود مسبقاً
        const existingUser = await AuthUser.findOne({ email: email });
        if (existingUser) {
            return res.render('auth/signup', {
                errors: ['البريد الإلكتروني مستخدم بالفعل. الرجاء استخدام بريد آخر.'],
                oldUsername: username,
                oldEmail: ''
            });
        }

        // 6. تشفير كلمة المرور
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 7. إنشاء المستخدم الجديد
        const newUser = new AuthUser({
            username: username,
            email: email,
            password: hashedPassword
        });
        await newUser.save();

        console.log('✅ تم إنشاء الحساب:', email);
        // 8. التوجيه إلى صفحة تسجيل الدخول
        res.redirect('/login');
    } catch (err) {
        console.log('❌ خطأ في إنشاء الحساب:', err);
        res.render('auth/signup', {
            errors: ['حدث خطأ غير متوقع. حاول مرة أخرى.'],
            oldUsername: username,
            oldEmail: email
        });
    }
}
// ____________________________________________________________________
const post_login =  async (req, res) => {

    const { email, password } = req.body;
    console.log("محاولة تسجيل الدخول بـ:", email, "وكلمة المرور:", password);

    try {
        const loginUser = await AuthUser.findOne({ email: email });

        // 🟡 البريد غير موجود
        if (!loginUser) {
            return res.render("auth/login", {
                error: "البريد الإلكتروني غير مسجل لدينا",
                oldEmail: email
            });
        }


        // 🟡 التحقق من كلمة المرور       

        const match = await bcrypt.compare(password.trim(), loginUser.password);

        if (!match) {
            return res.render("auth/login", {
                error: "كلمة المرور غير صحيحة",
                oldEmail: email
            });
        }

        // 🔐 إنشاء JWT
        const token = jwt.sign({ id: loginUser._id }, process.env.JWT_SECRET || process.env.JWTSECRET_KEY);
        res.cookie("jwt", token, { httpOnly: true, maxAge: 86400000 });

        console.log("✅ تم تسجيل الدخول بنجاح");
        res.redirect("/home");   // أو "/dashboard" حسب ما يُناسبك

    } catch (err) {
        console.log("❌ خطأ غير متوقع:", err);
        res.render("auth/login", {
            error: "حدث خطأ غير متوقع. حاول لاحقاً.",
            oldEmail: email
        });
    }
}














module.exports ={
    get_logout ,
    get_login,
    get_signup,
    post_signup,
    post_login,
    
}
