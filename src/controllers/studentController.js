const Student = require("../models/Student");
const Subject = require("../models/Subject");

exports.getAllStudents = (req, res, next) => {
  Student.getAllStudents((err, data) => {
    if (err) return next(err);
    res.json(data);
  });
};

exports.getStudentDetails = (req, res, next) => {
  const id = req.params.id;

  Student.getStudentById(id, (err, student) => {
    if (err) return next(err);
    if (!student) return res.status(404).json({ message: "Student not found" });

    Subject.getSubjectsByStudentId(id, (err, subjects) => {
      if (err) return next(err);
      res.json({ ...student, subjects });
    });
  });
};

exports.addStudent = (req, res, next) => {
  Student.createStudent(req.body, (err) => {
    if (err) return next(err);
    res.status(201).json({ message: "Student added" });
  });
};

exports.updateStudent = (req, res, next) => {
  Student.updateStudent(req.params.id, req.body, (err) => {
    if (err) return next(err);
    res.json({ message: "Student updated" });
  });
};

exports.deleteStudent = (req, res, next) => {
  const id = req.params.id;

  // delete subjects first
  const db = require("../config/db");

  db.query("DELETE FROM SUBJECT1 WHERE student_id = ?", [id], (err) => {
    if (err) return next(err);

    db.query("DELETE FROM STUDENT1 WHERE student_id = ?", [id], (err2) => {
      if (err2) return next(err2);
      res.json({ message: "Student and subjects deleted" });
    });
  });
};
