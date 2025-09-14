const path = require('path')
const express = require('express')
const multer = require('multer')

const app = express()
const PORT = 8000;
// const upload = multer({ dest: 'uploads/' }) //front end se jo bhi data ayega usko upload/ wale folder me daal do

//storage the img 
const storage = multer.diskStorage({
    destination: function (req, file, cb) { //cb for callback fun
        cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
         // Extract the file extension from the original filename
         const ext = path.extname(file.originalname);
         cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});


const upload=multer({storage})



app.set("view engine","ejs")
app.set("views",path.resolve("./views"))


app.use(express.urlencoded({extended:false})); //form data ko parse krne me help karta hai

app.get("/",(req,res)=>{
    return res.render("homepage")
})

app.post("/upload",upload.single("profileImage"),(req,res)=>{
    console.log(req.body);
    console.log(req.file);
    return res.redirect("/")
    })
    
    




app.listen(PORT,()=>console.log(`server started at PORT:${PORT}`))