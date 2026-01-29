const db = require("../config/db");

exports.getAllStudents = (callback) => {
  db.query("SELECT * FROM STUDENT1", callback);
};

exports.getStudentById = (id, callback) => {
  db.query(
    "SELECT * FROM STUDENT1 WHERE student_id = ?",
    [id],
    (err, result) => {
      if (err) return callback(err);
      callback(null, result[0]);
    },
  );
};

exports.createStudent = (data, callback) => {
  const { student_id, name, age } = data;
  db.query(
    "INSERT INTO STUDENT1 (student_id, name, age) VALUES (?, ?, ?)",
    [student_id, name, age],
    callback,
  );
};

exports.updateStudent = (id, data, callback) => {
  const { name, age } = data;
  db.query(
    "UPDATE STUDENT1 SET name=?, age=? WHERE student_id=?",
    [name, age, id],
    callback,
  );
};

exports.deleteStudent = (id, callback) => {
  db.query("DELETE FROM STUDENT1 WHERE student_id=?", [id], callback);
};
