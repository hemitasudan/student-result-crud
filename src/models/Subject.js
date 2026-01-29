const db = require("../config/db");

exports.getSubjectsByStudentId = (studentId, callback) => {
  db.query(
    "SELECT * FROM SUBJECT1 WHERE student_id = ?",
    [studentId],
    callback,
  );
};

exports.addSubject = (data, callback) => {
  const { id, subject_name, marks, student_id } = data;
  db.query(
    "INSERT INTO SUBJECT1 (id, subject_name, marks, student_id) VALUES (?, ?, ?, ?)",
    [id, subject_name, marks, student_id],
    callback,
  );
};

exports.updateMarks = (id, marks, callback) => {
  db.query("UPDATE SUBJECT1 SET marks=? WHERE id=?", [marks, id], callback);
};

exports.deleteSubject = (id, callback) => {
  db.query("DELETE FROM SUBJECT1 WHERE id=?", [id], callback);
};
