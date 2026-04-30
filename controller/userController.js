const AuthUser = require("../models/authUser")
const jwt = require('jsonwebtoken');
let moment = require('moment')

// ----------------------------------------------------
const getAllUsers = (req, res) => {
    const decoded = jwt.verify(req.cookies.jwt, process.env.JWTSECRET_KEY);

    AuthUser.findById(decoded.id)
        .then((result) => {
            console.log(result)
            res.render("index", { arr: result.customerInfo, moment: moment })

        }).catch((err) => {
            console.log(err)
        })

}
//-----------------------------------------------------

const renderEditPage = (req, res) => {

    const currentUser = res.locals.user
    const customerId = req.params.id    

    const customer = currentUser.customerInfo.id(customerId)

    if (!customer) {
        return res.redirect("/home")
    }

    res.render("user/edit", {
        userIfo : customer,
       user:currentUser,
        moment: moment
    })

}
// -----------------------------------------------------

const renderViewPage = (req, res) => {

    const currentUser = res.locals.user;
    const customerId = req.params.id;

    const customer = currentUser.customerInfo.id(customerId)

    if (!customer) {
        return res.redirect("/home")
    }

    res.render("user/view", {
        userIfo : customer,
        user: currentUser,
        moment: moment
    })

}
// ----------------------------------------------------------
const searchUsers = (req, res) => {
    const currentUser = res.locals.user;
    const searchText = req.body.searchText?.trim() || '';

    let results = currentUser.customerInfo;

    // إذا أدخل المستخدم كلمة بحث، نقوم بتصفية المصفوفة
    if (searchText) {
        const regex = new RegExp(searchText, 'i'); // i = غير حساس للأحرف الكبيرة
        results = results.filter(customer =>
            regex.test(customer.firstName) ||
            regex.test(customer.lastName)  ||
            regex.test(customer.email)      // يمكنك إضافة حقول أخرى مثل الإيميل
        );
    }

    // عرض صفحة البحث مع النتائج وكلمة البحث (لتبقى ظاهرة في الحقل)
    res.render("user/search", {
        arr: results,        // المصفوفة المصفاة
        moment: moment,
        query: searchText    // ليملأ شريط البحث مجدداً
    });
};
// ------------------------------------------------------------------------
const deleteUser = async (req, res) => {
    try {
        const currentUser = res.locals.user;
        const customerId = req.params.id;

        // إزالة العميل من المصفوفة باستخدام pull
        currentUser.customerInfo.pull({ _id: customerId });
        // حفظ التغييرات
        await currentUser.save();

        console.log('✅ تم حذف العميل بنجاح');
        res.redirect('/home');   // إعادة توجيه إلى الصفحة الرئيسية   

    } catch (error) {
        console.log('❌ خطأ في الحذف:', error);
        res.redirect('/home');
    }

}
//-----------------------------------------------------------------------
const updateUser =async (req, res) => {
    const currentUser = res.locals.user;
    const customerId = req.params.id;

    // العثور على العميل المراد تحديثه
    const customer = currentUser.customerInfo.id(customerId)

    if (!customer) {
        return res.redirect("/home")
    }

    // تحديث حقول العميل بالبيانات الجديدة من النموذج
    // (استخدم Object.assign أو عيّن كل حقل يدوياً)
    Object.assign(customer, req.body); // تأكد من تطابق أسماء الحقول
    customer.updatedAt = new Date()

    try {
        await currentUser.save();  // حفظ المستند الأصلي (الذي يحتوي التغييرات)
        res.redirect("/home");
    } catch (err) {
        console.log("خطأ في التحديث:", err);
        res.redirect(`/edit/${customerId}`); // أو عرض رسالة خطأ
    }

}
// ----------------------------------------------------------------------
const renderAddPage = (req, res) => {

    res.render("user/add")

}
// ------------------------------------------------------------------
const createUser = async (req, res) => {
    try {

        const currentUser = res.locals.user;
        // إنشاء كائن العميل من النموذج المرسل
        const newCustomer = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            gender: req.body.gender,
            age: req.body.age,
            country: req.body.country,
            createdAt: new Date()
        };

        currentUser.customerInfo.push(newCustomer)
        await currentUser.save()

        res.redirect("/home")

    } catch (err) {
        console.log("خطأ أثناء إضافة العميل:", err);
        res.redirect("/home");
    }

}
// -------------------------------------------------------------------

module.exports = {
    getAllUsers,
    renderEditPage,
    renderViewPage,
    searchUsers,
    deleteUser,
    updateUser,
    renderAddPage,
    createUser
}