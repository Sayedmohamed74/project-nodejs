const asyncWrapper = require("../middleware/asyncWrapper");
const User = require("../models/user.model");
const httpStatusText = require("../utils/httpStatusText");
const brypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const getAllUsers = asyncWrapper(async (req, res, next) => {
  const users = await User.find({},{ password: 0, __v: 0 });
  console.log(users)
  res.json({ status: httpStatusText.SUCCESS, data: { users } });
});

const register = asyncWrapper(async (req, res, next) => {
  const { firstName, lastName, email, password , role } = req.body;
  const OldUser = await User.findOne({ email });
  if (OldUser) {
    const error = new Error();
    error.message = "User already exists with this email";
    error.statusCode = 400;
    return next(error);
  }
  const salt = await brypt.hash(password, 10);
  const newUser = new User({ firstName, lastName, email, password: salt , role ,avatar:req.file?req.file.filename:null });
  const tokens = jwt.sign({ email: newUser.email, id: newUser._id , role:newUser.role }, "1234",{ expiresIn: "3m" });
  console.log("token", tokens);
  newUser.token = tokens;
  console.log('user',newUser)
  await newUser.save();
  res
    .status(201)
    .json({ status: httpStatusText.SUCCESS, data: { user: newUser } });
});
const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    const error = new Error();
    error.message = "Please provide email and password";
    error.statusCode = 400;
    return next(error);
  }
  const user = await User.findOne({ email });
  console.log(user)
  const matchPassword = await brypt.compare(password, user.password);
  console.log("matchPassword",matchPassword)
  if (user && matchPassword) {
    const token = jwt.sign({ email: user.email, id: user._id , role:user.role }, "1234",{ expiresIn: "3m" });
  console.log("token", token);
    return res.json({ status: httpStatusText.SUCCESS, data: {token:token } });
  } else {
    const error = new Error();
    error.message = "Invalid Credentials";
    error.statusCode = 401;
    return next(error);
  }
});

module.exports = {
  getAllUsers,
  register,
  login,
};
