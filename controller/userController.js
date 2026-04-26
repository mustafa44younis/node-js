
const User= require("../models/customerSchema")
let moment = require('moment')

// ----------------------------------------------------
const getAllUsers =  (req, res) => {
    User.find()
    .then((result)=>{       
        res.render("index",{arr:result ,moment : moment})
        
    }).catch((err)=>{
        console.log(err)
    })
    
    }
//-----------------------------------------------------

const renderEditPage =  (req, res) => {

    User.findById(req.params.id)
    .then((result)=>{

    res.render("user/edit" ,{user : result})

    }).catch((err)=>{
        console.log(err)
        res.redirect("/home")
    })
    
    }
// -----------------------------------------------------

const renderViewPage =  (req, res) => {
    const userId = req.params.id

    User.findById(userId)

    .then((result)=>{

    console.log("✅ بيانات المستخدم:", result)
    res.render("user/view",  { user: result , moment : moment})

    }).catch((err)=>{
        console.log("❌ خطأ:", err)
        res.redirect('/home')  
    })
    
    }
// ----------------------------------------------------------
const searchUsers = (req, res) => {
  
    const searchText = req.body.searchText.trim()

    User.find( {$or : [{firstName : searchText},{lastName : searchText}]})
    .then((result)=>{
        console.log(result)
        res.render("user/search",{arr : result, moment :moment})

    }).catch((err)=>{

        console.log(err)
    })
        
    }
// ------------------------------------------------------------------------
const deleteUser =  (req, res) => {
    User.findByIdAndDelete(req.params.id)
    .then((result)=>{
        console.log("Doneee")
        res.redirect("/home" ,{user: result})
    }).catch((err)=>{
        console.log('❌ خطأ في الحذف:', err);
        res.redirect('/home');
    })

    
    }
//-----------------------------------------------------------------------
const updateUser =  (req,res)=>{
    const userId = req.params.id
    const updatedData= req.body // البيانات الجديدة من النموذج

    User.findByIdAndUpdate(userId , updatedData , { new: true })
    .then((result)=>{

        res.redirect("/home")
    })
    .catch((err)=>{
        console.log("خطا في التحديث ❌", err)
        res.redirect(`/edit/${userId}`)
    })

    }
// ----------------------------------------------------------------------
const renderAddPage =  (req, res) => {

    res.render("user/add")
    
    }
// ------------------------------------------------------------------
const createUser = (req, res) => {
  
    User
    .create(req.body)
    .then(()=>{

        res.redirect("/home")
    }).catch((err)=>{    
        console.log(err)
    })  
    
    }
// -------------------------------------------------------------------

module.exports ={
    getAllUsers ,
    renderEditPage,
    renderViewPage,
    searchUsers,
    deleteUser,
    updateUser,
    renderAddPage,
    createUser
}