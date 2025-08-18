// controllers/attendanceController.js
const { Attendance ,User} = require('../models');

exports.markAttendance = async (req, res) => {
  try {
    const { memberId, classId, date, status = 'present' } = req.body;
    // trainer or staff or owner or superadmin may mark
    const a = await Attendance.create({ memberId, classId, date: date || new Date(), status });
    res.status(201).json(a);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAttendanceForMember = async (req, res) => {
  try {
    const memberId = req.params.memberId || req.user.id;
    const rows = await Attendance.findAll({ where: { memberId } });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getmyAttandance = async (req, res) => {
  try {
    const memberId =  req.user.id;
   const iam = await User.findByPk(memberId);
    console.log(iam.fullName,"you are present");
    
    const rows = await Attendance.findAll({ where: { memberId } });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
