const express = require("express");
const router = express.Router();
const  multer  = require('multer');
const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
    }
});
const fileFilter = (req, file, cb) => {
    const imgeTypes = file.mimetype.startsWith('image/');
    if (imgeTypes) {
        cb(null, true);
    }
    else {
        cb(new Error('Only image files are allowed'), false);
    }
}
const upload = multer({storage: diskStorage, fileFilter: fileFilter}); 
const usersController = require("../controllers/users.controller");
const verifyToken = require("../middleware/verifyToken");

router.route("/").get(verifyToken,usersController.getAllUsers);

router.route("/register").post(upload.single('avatar'),usersController.register);
router.route("/login").post(usersController.login);

module.exports = router;
