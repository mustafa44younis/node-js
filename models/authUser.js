const mongoose =require("mongoose")
const Schema =mongoose.Schema

// define the Schema (the structure of the article)
const authUserSchema = new Schema({
username : {
    type: String,
    required: true,
    unique: true,
    trim: true
},
email : {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    trim: true
},
password : {
    type: String,
    required: true
}

});

// Create a model based on that schema
const AuthUser = mongoose.model("User", authUserSchema);


// export the model
module.exports = AuthUser;







