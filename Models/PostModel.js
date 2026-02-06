
// importing the mongoose 
const mongoose= require('mongoose')

const PostSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true// refeence to the post model
    },body:{
        type:String,
        required:true,
    },
    likes:[{
        type:mongoose.Schema.Types.ObjectId, // type is ID 
        ref:"Like",     // reference to the likes on the comment 
        // we dont store whole information we just refer it using id 
        // it is in array bacuse multiple user can like on  single post 
    }],
     comments:[{
        type:mongoose.Schema.Types.ObjectId, //type is ID 
        ref:"Comment",// referecne to the comment on  the post 
          // we dont store whole information we just refer it using id 
          //// it is in array bacuse multiple user can commnent on single post 
    }]
 })



//export
module.exports=mongoose.model("Post",PostSchema)