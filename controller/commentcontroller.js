//import model

const Comment=require('../Models/Commentmodel')
const Post=require('../Models/PostModel')

// buisness logic
exports.createComment=async(req,res)=>{
      try{
        //fetch data from req body
     const{post,user,body}=req.body;

     // creating comment object 

      const comment =new Comment({
        post,user,body
      });
    // adding comment to the database
    // we can also use  save method to create entry in db  and for using save method we need to first create the object then use save method 
       const savedComment=await comment.save();

       //find the post by id ,add the new comment to its comments array
       const updatePost =await Post.findByIdAndUpdate(post,{$push:{comments:savedComment._id}},{new:true})
      .populate("comments")//populate the comments  array with the  comment document 
       .exec();
       res.json({
        post:updatePost,
       })

      }
      catch(error){
        return res.status(500).json({
            error:"error while creating the comment ",
            message:error.message,
        }); 
      }
      
     
}