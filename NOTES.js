// // koi  pacakage ka instance  lena hota to require krte h 
//  const mongoose=require("mongoose");

//  // koi  function kisi file le anna hota h to destructuring krte h bina iske b kr skte h 
//   const{ createComment}=require('../BlogApp/controller/Commentcontroller');
//     const  createComment=require('../BlogApp/controller/Commentcontroller');

//   // agr kewal model ya koi  value import krnah toh bina destructuring ke rkte h 
//   const {Comment}=require('../Models/Commentmodel')
// const Post=require('../Models/PostModel')

// //

// // Multiple exports ho → destructuring
// // Single export ho → ek hi variable me le lo


//  // agr aise export kr rhe to hm name change kr skte h import ke samay 
// module.exports=router;
// const blog=require('./routes/blog')


//  // agr aise export kr rhe to hm name change  nhi. kr skte h import ke samay 
// // module.exports={router};
// // const {router}=require('./routes/blog')




//  module.exports=mongoose.model("Comment",commentSchema)//
//   // first is model name and ther is schema name
//   // Always create model name  with capital letters 
  
  


// // jb bhi type  mien id mention krenge tb tb hame refercne dene hogi ki kis model ko refer kr rha h 
// //type:mongoose.Schema.Types.ObjectId, // type is ID 
//  //    ref:"Like", 


// populate krte samay exact array ka naam likkhte h na ki model ka 
// populate se actual id ke badle actual comment ya data aa jata h