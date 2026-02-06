// import models
const Post =require('../Models/PostModel')
const Like =require('../Models/Likemodel')


// like a post 
exports.Likeapost= async(req,res)=>{
    try{
     const {post,user}=req.body
     const like= new  Like ({
        post,user
     });
     const savedliked=await like.save();

     // update post colection like array 
  
        const updatePost =await Post.findByIdAndUpdate(post,{$push:{likes:savedliked._id}},{new:true})
              .populate("likes")//populate the likes  array with the  comment document 
              // populate is used to show whole body of the body using id 
              .exec();
              res.json({
               post:updatePost,
              })
     
    } catch(error) {
         return res.status(400).json({
            error:"error while liking the post  ",
            message:error.message,
        }); 
    } 
}



// like a post 
exports.UnLikeapost= async(req,res)=>{
    try{
     const {post,like}=req.body
    // find and delete from the liked collection 
    // yha pr hm like id and post id dono match krne ke baad post delete kr rhe h
    // kewal like ki id se  b delete se kr skte h 
    //_id ye dault h jo hr document ko milta h  
      const deletelike=await Like.findOneAndDelete({post:post,_id:like})

     // update post colection like array 
        const updatePost =await Post.findByIdAndUpdate(post,{$pull:{likes:deletelike._id}},{new:true})// we can also use likes:like
              .populate("likes")//populate the likes  array with the  comment document 
              // populate is used to show whole body of the body using id 
            //   .exec();
              res.json({
               post:updatePost,
              })
     
    } catch(error) {
         return res.status(400).json({
            error:"error while unliking  the post  ",
            message:error.message,
        }); 
    } 
}