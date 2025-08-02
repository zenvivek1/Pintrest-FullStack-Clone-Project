var express = require('express');
var router = express.Router();
const postModel = require("./post");
const userModel = require("./users");
const passport = require("passport");
const upload = require("./multer");

const localStrategy = require("passport-local");
const { routes, route } = require('../app');
passport.use(new localStrategy(userModel.authenticate()));




/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get("/profile",isLoggedIn, async function(req,res){
    const user = await userModel.findOne({
      username : req.session.passport.user
     }).populate("posts")
     console.log(user) 
    res.render("profile",{user});
});

router.post("/register", function (req, res) {

  const newUser = new userModel({
    username: req.body.username,
    email: req.body.email,
    fullname: req.body.fullname
  });

  userModel.register(newUser, req.body.password)
    .then(function () {
      passport.authenticate("local")(req, res, function () {
        res.redirect("/profile");
      })
    })
});



router.get("/login",function(req,res){
  res.render("login",{error : req.flash("error")});
})

router.get("/feed",function(req,res){

})

router.post("/upload",isLoggedIn,upload.single("file"), async function(req,res){
    if(!req.file){
      return res.status(400).send("No files were uploaded");
    }
    const User = await userModel.findOne({username : req.session.passport.user});
    const Post = await postModel.create({
      postText : req.body.imagetext,
      image : req.file.filename,
      user : User._id,
    });
    User.posts.push(Post._id);
    await User.save();
    res.redirect("/profile");
});

 

router.post("/login", passport.authenticate("local",{
  successRedirect : "/profile",
  failureRedirect : "/login",
  failureFlash : true
}) ,function (req, res) { 
});

router.get("/logout",function(req,res,next){
    req.logout(function(err){
      if(err) {return next(err); }
      res.redirect('/');
    })
})

function isLoggedIn(req,res,next){
    if(req.isAuthenticated()){
      return next();
    }
    res.redirect('/login');
}

module.exports = router;
