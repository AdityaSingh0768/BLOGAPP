
// importing the mongoose 
const mongoose= require('mongoose')

//route hanlder
 const likeSchema= new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",// refeence to the post model
    },user:{
        type:String,
        required:true,
    }
 })

 module.exports=mongoose.model("Like",likeSchema)// Like is the model name 


  