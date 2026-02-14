import express from "express"
import mongoose from "mongoose";
const app=express()
const port=8000;

//connect db
mongoose
.connect("mongodb://127.0.0.1:27017/project")
.then(() => console.log("Database connected"))
.catch((err) => console.log("Error:", err));

//create user schema
const userSchema=new mongoose.Schema({
    firstname:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },
    age:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    }

})
//create model
const User=mongoose.model("user",userSchema)

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));



app.get('/users',(req,res)=>{
      res.json({User})
})
app.post('/api/users',async (req,res)=>{
       const body=req.body;
       if( !body||!body.firstname||!body.lastname||!body.age||!body.email){
          return res.status(400).json({msg:"All field are req"})
        }
      const result=  await User.create({
            firstname:body.firstname,
            lastname:body.lastname,
            age:body.age,
            email:body.email
        })
        console.log(result)
    return res.status(201).json({msg:"User created sussessfully"})
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

