const path = require('path');
const methodOverride = require('method-override')
const { v4: uuid } = require('uuid'); 
const express = require('express');
const app = express();
const jsdom = require("jsdom");
const mongoose = require('mongoose');
const bodyParser = require('body-parser')
const rePost = {};

mongoose
.connect('mongodb://127.0.0.1:27017/test-site')
.then(() =>
      {
       console
       .log("Connection open")
      })
.catch(err =>
       {
        console
        .log("ERROR");
        console
        .log(err)
       });

app
.use(express
     .urlencoded({ extended: true }))

app
.use(express
     .json())

app
.use(express
     .static('assets'))

app
.use(express
     .static('public'))

app
.use(express
     .static('partials'))

app
.use(methodOverride('_method'))

app
.set('views',
     path
     .join(__dirname,
           'views'),
     path
     .join(__dirname,
           'views/partials'))

app
.set('view engine', 
     'ejs')

app
.get('/', 
     (req, 
      res) => 
     {
      res
      .render('index');
     })

app
.get('/softdevTEST',
     (req, 
      res) =>
     {
      res
      .render('softdevTEST');
     })

app
.get('/nardesTEST',
     (req, 
      res) =>
     {
      res
      .render('nardesTEST');
     })

app
.get('/personal', 
     (req, 
      res) => 
     {
      res
      .render('personal');
     })


const newPost = new mongoose.Schema({
                                   name: String,
                                email: String,
                                message: String
                                  });

const BlogPost = mongoose.model('BlogPost', newPost);

const Post = new BlogPost();

Post
.save()
.then(res => 
      console
      .log("Saved!", 
           res))
.catch(err => 
       console
       .log(err));

app
.post('/personal', (req, res) => {let postData = new BlogPost(req.body); console.log(postData);
     postData.save()
     .then(item => {res.send("info saved to DB"); res.redirect('/personal');})
     .catch(err => {console.log("not saved to DB")
                    console.log(err);
     })
})

app
.get("/personal/:id", async (req, res) => {
  let collection = await db.collection("posts");
  let query = {_id: ObjectId(req.params.id)};
  let result = await collection.findOne(query);
  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
});

//       const usrInputSchema = new mongoose
//                                  .Schema({
//                                           Username: String,
//                                           Post: String,
//                                           Date: Number
//                                          });
      
//       let BlogPost = mongoose
//                        .model('BlogPost', 
//                               usrInputSchema);

// app
// .post("/personal",
//       (req, 
//        res) =>
//       {
//        BlogPost = new usrInputSchema(req
//                                      .body);
//         let output;
//         (async () => { output = await BlogPost.save();})
        
//       })
      
app
.listen(3000, 
        () =>
        {
         console
         .log("listening");
        })
        
//app
//.post('/personal',
   //  (req, 
    //  res) =>
   //  {
 //     const {
 //            username,
  //           comment
  //          } = req
    //            .body;
   //   comments
   //   .push({
   //          username,
    //         comment,
    //         id: uuid()
     //       });
   //   res
  //    .redirect('/personal');
  //   })

// app
// .get('/personal/:id/edit', 
//      (req, 
//      res) => 
//      {
//       const { id } = req
//                      .params;
//       const comment = comments
//                       .find(c => c
//                                  .id === id);
//       res
//       .render('personal', 
//               { comment })
//      })

// app
// .patch('/personal/:id',
//        (req,
//         res) =>
//        {
//         const { id } = req
//                        .params;
//         const comBod = comments
//                        .find(c => c
//                                   .id === id); 
//         const nuCom = req
//                       .body
//                       .comment;
//         comBod
//         .comment = nuCom;
//         res
//         .redirect('/personal');
//        })