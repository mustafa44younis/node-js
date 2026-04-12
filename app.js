const express = require('express')
const app = express()
const port = 3001
const mongoose = require('mongoose');

const Mydata= require("./models/myDataSchema")

app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'))


// Auto Refresh
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));
 
 
const connectLivereload = require("connect-livereload");
app.use(connectLivereload());
 
liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});
// -------------------------------------

app.get('/', (req, res) => {
  res.render("index",{})

})

app.get("/user/add.html", (req, res) => {
  res.render("user/add")
})

app.get("/user/view.html", (req, res) => {
  res.render("user/view")
})

app.get("/user/edit.html", (req, res) => {
  res.render("user/edit")
})


mongoose.connect("mongodb+srv://mustafayounis:JiE7aa2VqtlzQbFV@cluster0.372phde.mongodb.net/all-data?appName=Cluster0")
.then(()=>{
    app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
    })
})
.catch((err) => {
    console.log("❌ خطأ في الاتصال بقاعدة البيانات:", err)
})
