var express = require('express');
const { default: mongoose } = require('mongoose');
var router = express.Router();
const plm = require("passport-local-mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/nayaappforgolus");

const userSchema = mongoose.Schema({
  username : {
    type : String,
    required : true,
    unique : true
  },  
  password : {
    type : String,
  },
  posts : [{
    type : mongoose.Schema.Types.ObjectId,
    ref : 'Post'
  }],
  dp : {
    type : String,
    //Assuming file path
  },
  email : {
    type : String,
    required : true,
    unique : true
  },
  fullname : {
    type : String,
    required : true
  }
})


userSchema.plugin(plm);

module.exports = mongoose.model("userModel",userSchema);
