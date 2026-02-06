//import model

const Post=require('../Models/PostModel')

// buisness logic
exports.createPost=async(req,res)=>{
      try{
        //fetch data from req body
     const{title,body}=req.body;

     // creating Post object 

      const post =new Post({
        title,body
      });
    // adding Post to the database
       const savedPost=await post.save();
       res.json({
        post:savedPost,
       })
      }
      catch(error){
        return res.status(400).json({
            error:"error while creating the post  ",
            message:error.message,
        }); 
      }
         
}


exports.getAllPosts= async(req,res)=>{
    try{
       const posts=await Post.find().
       populate('comments').populate('likes').exec(); 
       res.json({
        posts,
       })

    } catch(error){
       return res.status(400).json({
        error:"error while fetching the data"
       })


    }
}