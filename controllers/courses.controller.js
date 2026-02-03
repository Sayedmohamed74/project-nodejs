const { validationResult } = require("express-validator");
const Course = require("../models/course.model");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middleware/asyncWrapper");

const getAllCourses = async (req, res) => {
  const query = req.query;
  const limit = parseInt(query.limit) || 10;
  const page = parseInt(query.page) || 1;
  const skip = (page - 1) * limit;
  const courses = await Course.find().skip(skip).limit(limit);
  console.log(courses);

  res.json({
    status: httpStatusText.SUCCESS,
    data: {
      courses,
    },
  });
};

const getCourse = asyncWrapper(async (req, res, next) => {
  const course = await Course.findById(req.params.courseId);
  if (!course) {
    const error = new Error();
    error.message = "Course not found";
    error.statusCode = 404;

    return next(error);
  }
  return res.json({ status: httpStatusText.SUCCESS, data: { course } });
});

const addCourse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ status: httpStatusText.FAIL, errors: errors.array() });
  }
  const newCourse = new Course(req.body);
  await newCourse.save();
  res
    .status(201)
    .json({ status: httpStatusText.SUCCESS, data: { course: newCourse } });
};

const updateCourse = async (req, res) => {
  const courseId = req.params.courseId;
  try {
    const updatedCourse = await Course.updateOne(
      { _id: courseId },
      {
        $set: { ...req.body },
      },
    );
    return res
      .status(200)
      .json({ status: httpStatusText.SUCCESS, data: { updatedCourse } });
  } catch (err) {
    console.log(courseId);
    return res
      .status(500)
      .json({ status: httpStatusText.ERROR, msg: "Internal server error" });
  }
};

const deleteCourse = async (req, res) => {
  const courseId = req.params.courseId;
  try {
    await Course.deleteOne({ _id: courseId });
    return res.status(200).json({
      status: httpStatusText.SUCCESS,
      msg: "Course deleted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      status: httpStatusText.SERVER_ERROR,
      msg: "Internal server error",
    });
  }
};

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
