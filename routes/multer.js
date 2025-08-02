const multer = require("multer");
const {v4: uuidv4 } = require('uuid');
const path = require("path");

const storage = multer.diskStorage({
    destination : function(req,file,cb){
        cb(null,"./public/images/uploads") //destination folder for uploads
    },
    filename : function(req,file,cb){

        const uniqueFilename = uuidv4(); //generate unique file name using uuid
        cb(null, uniqueFilename+path.extname(file.originalname));
    }
});

module.exports = multer({storage : storage});
