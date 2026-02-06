
// importing the mongoose 
const mongoose= require('mongoose');

//route hanlder
 const commentSchema= new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId, // id ko refer krne  ka tarika h 
        ref:"Post", // ref se batate h kis model ki id ko refer kr rha.h 
    },user:{
        type:String,
        required:true,
    },
    body:{
        type:String,
        required:true,
    }
 })

 module.exports=mongoose.model("Comment",commentSchema)// start with uppercase 


  