const mongoose = require('mongoose');

const usrInputSchema = new mongoose
                           .Schema({
                                    Username: String,
                                    Post: String,
                                    Date: Number
                                   });

const BlogPost = mongoose
                 .model('BlogPost', 
                        usrInputSchema);

module
.exports = BlogPost;

// function callbackFunction(event) 
// {
//  let myFormData = new FormData(event
//                                .target);
//  console
//  .log(myFormData);
//  const formDataObj = {};
//  myFormData
//  .forEach((value, 
//            key) => (formDataObj[key] = value));
//  console
//  .log(formDataObj);
// };

// form
// .addEventListener('submit', 
//                   function(e) 
//                   {
//                    e
//                    .preventDefault();
//                    callbackFunction(e)
//                   });

// const blogPostFirst = new BlogPost({
//                                     Username: "jennR",
//                                     Post: "hello",
//                                     Date: 12
//                                    });

// blogPostFirst
// .save()
// .then(res => 
//       console
//       .log("Saved!", 
//            res))
// .catch(err => 
//        console
//        .log(err));
