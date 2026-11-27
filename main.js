const path = require('path');
const methodOverride = require('method-override')
const { v4: uuid } = require('uuid'); 
const express = require('express');
const app = express();
const jsdom = require("jsdom");
const { JSDOM } = jsdom;
const mongoose = require('mongoose');
const blogPost = require("./public/index");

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

app
.post("/personal", 
      (req, 
       res) =>
      {
       const savePost = new blogPost(req
                                     .body);
       savePost
       .save((error,
              savedPost) =>
             {
              if (error)
              {throw error}
              res
              .join(savedPost)
             })
      })
      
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