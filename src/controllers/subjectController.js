const Subject = require("../models/Subject");

exports.addSubject = (req, res, next) => {
  Subject.addSubject(req.body, (err) => {
    if (err) return next(err);
    res.json({ message: "Subject added" });
  });
};

exports.updateSubject = (req, res, next) => {
  Subject.updateMarks(req.params.id, req.body.marks, (err) => {
    if (err) return next(err);
    res.json({ message: "Marks updated" });
  });
};

exports.deleteSubject = (req, res, next) => {
  Subject.deleteSubject(req.params.id, (err) => {
    if (err) return next(err);
    res.json({ message: "Subject deleted" });
  });
};
