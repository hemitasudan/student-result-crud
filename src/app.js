const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Student Result API running 🚀");
});

app.use("/students", studentRoutes);
app.use("/subjects", subjectRoutes);

app.use(errorHandler);

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
