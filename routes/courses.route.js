const express = require("express");
const router = express.Router();
const coursesController = require("../controllers/courses.controller");
const { body } = require("express-validator");
const verifyToken = require("../middleware/verifyToken");
const allowedTo = require("../middleware/allowedTo");

router.get('/',coursesController.getAllCourses);
router.get('/:courseId',coursesController.getCourse);
router.post('/',verifyToken,allowedTo('admin','manger'),[
    body('title').not().isEmpty().withMessage('Title is required'),
    body('price').isNumeric().withMessage('Price must be a number')
],coursesController.addCourse);
router.patch('/:courseId',verifyToken,allowedTo('admin','manger'),coursesController.updateCourse);
router.delete('/:courseId',verifyToken,allowedTo('admin','manger'),coursesController.deleteCourse);

module.exports = router;