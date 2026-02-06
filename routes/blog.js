const express=require('express')

 const router=express.Router();

 // import  controller 
 const {createComment} =require('../controller/commentcontroller')
  const {createPost,getAllPosts} =require('../controller/postcontroller')

 const{Likeapost,UnLikeapost}=require('../controller/likecontrooler')
 const{Showcontent}=require('../controller/Dummycontroller');
//mapping create
 router.post('/comments/create' ,createComment)
 //mapping create
 router.post('/posts/create' ,createPost)

  //mapping create
router.get('/posts' ,getAllPosts)
router.post('/likes/like',Likeapost)

router.post('/likes/unlike',UnLikeapost)// we can use delete method also. 
router.get('/Dummyroute',Showcontent);
 

 // export 
 module.exports=router;