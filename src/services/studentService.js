const Student = require("../models/Student");
const Subject = require("../models/Subject");

exports.getAllStudents = (callback) => {
  Student.findAllStudents(callback);
};

exports.getStudentDetails = (studentId, callback) => {
  Student.findStudentById(studentId, (err, student) => {
    if (err) return callback(err);
    if (!student)
      return callback({ status: 404, message: "Student not found" });

    Subject.findSubjectsByStudentId(studentId, (err, subjects) => {
      if (err) return callback(err);

      callback(null, {
        student_id: student.student_id,
        name: student.name,
        age: student.age,
        email: student.email,
        subjects,
      });
    });
  });
};

exports.addStudent = (data, callback) => {
  Student.addStudent(data, callback);
};

exports.updateStudent = (id, data, callback) => {
  Student.updateStudent(id, data, callback);
};

exports.deleteStudent = (id, callback) => {
  Student.deleteStudent(id, callback);
};
