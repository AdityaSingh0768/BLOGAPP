
// importing the mongoose 
const mongoose= require('mongoose')

//route hanlder
 const Dummyschema= new mongoose.Schema({
    body:{
        type:String,
        required:true,
    }
 })

 module.exports=mongoose.model("Dummy",Dummyschema)// start with uppercase 

