// const {MongoClient} = require('mongodb');
// const url = 'mongodb+srv://srashwan742000_db_user:sa01011yed@learn-mongo-db.jv8schw.mongodb.net/?appName=learn-mongo-db';

// const client = new MongoClient(url);
// const main = async () => {
//     await client.connect();
//     console.log("Connected to MongoDB");
//     const db = client.db('codeZone');
//     const collection = db.collection('courses');

//     const courses = await collection.find({}).toArray();
//     console.log(courses);
// }
// main();
require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
const httpStatusText = require("./utils/httpStatusText");
const mongoose = require("mongoose");
const url = process.env.MONGO_URL;

mongoose.connect(url).then(() => {
  console.log("Connected to MongoDB");
});
app.use(express.json());

const coursesRoute = require("./routes/courses.route");
const usersRoute = require("./routes/users.route");
app.use("/api/courses", coursesRoute);
app.use("/api/users", usersRoute);
app.use((req, res) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    msg: "Route not found",
  });
});
app.use((err, req, res, next) => {
    console.log(err)
  res.status(err.statusCode || 500).json({
    status: httpStatusText.ERROR,
    msg: err.message || "Internal Server Error",
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
