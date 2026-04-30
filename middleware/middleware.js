
const jwt = require('jsonwebtoken'); 

const requireAuth = (req, res, next) => {
    console.log("before run the function")
    const token = req.cookies.jwt
    if (token) {
        jwt.verify(token, process.env.JWTSECRET_KEY, (err)=>{
            if(err){
                res.redirect("/login")
            }else{
                next()    
            }
        })
        
    } else {
        res.redirect("/login")
    }
}
// --------------------------------------------------
const AuthUser = require("../models/authUser")
const checkIfUser = ( req , res, next)=>{
    const token = req.cookies.jwt

    if (token) {
        // login user
     jwt.verify(token, process.env.JWTSECRET_KEY, async(err,decoded)=>{
        if(err){
                res.locals.user= null
                next()
            }else{
                const loginUser = await AuthUser.findById(decoded.id).select("-password")

                res.locals.user = loginUser
                next()    
            }
        })
        
    }else{
        // not login user
        res.locals.user= null   
        next()
    }
}


// ----------------------------------------------------------------------


module.exports = {requireAuth,checkIfUser}