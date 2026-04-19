const express = require('express')
const app = express()
const port = process.env.PORT || 3001
const mongoose = require('mongoose');



const allRoutes = require('./routes/allRoutes')
const addUserRoutes = require('./routes/addRoutes')
const methodOverride = require('method-override');
// استيراد قائمة الدول
const countries = require('./data/countries');

// جعل قائمة الدول متاحة في جميع قوالب EJS
app.locals.countries = countries;

app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }));
// ✅ تفعيل method-override
// يبحث عن حقل `_method` في req.body أو query string
app.use(methodOverride('_method'));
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


mongoose.connect("mongodb+srv://mustafayounis:JiE7aa2VqtlzQbFV@cluster0.372phde.mongodb.net/all-data?appName=Cluster0")
.then(()=>{
    app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
    })
})
.catch((err) => {
    console.log("❌ خطأ في الاتصال بقاعدة البيانات:", err)
})

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});


app.use( allRoutes)
app.use( addUserRoutes)