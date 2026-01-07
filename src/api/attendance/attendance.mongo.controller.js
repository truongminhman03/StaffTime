const Attendance = require('../../schema/Attendance');

module.exports = (io, connectedUsers) => {
  // Get my attendance by date
  const getMyAttendanceByDate = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { date } = req.query;
      
      if (!date) {
        return res.status(400).json({ message: 'Thiếu ngày.' });
      }

      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ check_in: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get my attendance by date error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get my attendance by month
  const getMyAttendanceByMonth = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { year, month } = req.query;

      if (!year || !month) {
        return res.status(400).json({ message: 'Thiếu năm hoặc tháng.' });
      }

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ date: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get my attendance by month error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get my attendance by week
  const getMyAttendanceByWeek = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { year, week } = req.query;

      if (!year || !week) {
        return res.status(400).json({ message: 'Thiếu năm hoặc tuần.' });
      }

      // Calculate start and end date of the week
      const firstDayOfYear = new Date(year, 0, 1);
      const daysToAdd = (parseInt(week) - 1) * 7;
      const startDate = new Date(firstDayOfYear.setDate(firstDayOfYear.getDate() + daysToAdd));
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 6);
      endDate.setHours(23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ date: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get my attendance by week error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get fulltime attendance by date
  const getFulltimeAttendanceByDate = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { date } = req.query;

      if (!date) {
        return res.status(400).json({ message: 'Thiếu ngày.' });
      }

      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ check_in: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get fulltime attendance by date error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get fulltime attendance by month
  const getFulltimeAttendanceByMonth = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { year, month } = req.query;

      if (!year || !month) {
        return res.status(400).json({ message: 'Thiếu năm hoặc tháng.' });
      }

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ date: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get fulltime attendance by month error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get fulltime attendance by week
  const getFulltimeAttendanceByWeek = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { year, week } = req.query;

      if (!year || !week) {
        return res.status(400).json({ message: 'Thiếu năm hoặc tuần.' });
      }

      const firstDayOfYear = new Date(year, 0, 1);
      const daysToAdd = (parseInt(week) - 1) * 7;
      const startDate = new Date(firstDayOfYear.setDate(firstDayOfYear.getDate() + daysToAdd));
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 6);
      endDate.setHours(23, 59, 59, 999);

      const attendance = await Attendance.find({
        user_id,
        date: { $gte: startDate, $lte: endDate }
      }).sort({ date: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get fulltime attendance by week error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get admin attendance by month (for all users)
  const getAdminAttendanceByMonth = async (req, res) => {
    try {
      const { year, month } = req.query;

      if (!year || !month) {
        return res.status(400).json({ message: 'Thiếu năm hoặc tháng.' });
      }

      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59, 999);

      const attendance = await Attendance.find({
        date: { $gte: startDate, $lte: endDate }
      })
        .populate('user_id', 'full_name username')
        .sort({ date: -1 });

      res.json(attendance);
    } catch (err) {
      console.error('Get admin attendance by month error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Get my attendance dates
  const getMyDates = async (req, res) => {
    try {
      const user_id = req.session.user.id;

      const dates = await Attendance.distinct('date', { user_id });
      res.json(dates);
    } catch (err) {
      console.error('Get my dates error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Check in
  const checkIn = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { check_in, date, shift_type, note } = req.body;

      if (!check_in || !date) {
        return res.status(400).json({ message: 'Thiếu thông tin check-in.' });
      }

      // Check if already checked in today
      const checkInDate = new Date(date);
      checkInDate.setHours(0, 0, 0, 0);
      const endDate = new Date(checkInDate);
      endDate.setHours(23, 59, 59, 999);

      const existingCheckIn = await Attendance.findOne({
        user_id,
        date: { $gte: checkInDate, $lte: endDate },
        status: 'checked_in'
      });

      if (existingCheckIn) {
        return res.status(400).json({ 
          message: 'Bạn đã chấm công vào hôm nay. Vui lòng chấm công ra trước khi chấm công vào lại.' 
        });
      }

      const attendance = new Attendance({
        user_id,
        date: new Date(date),
        check_in: new Date(check_in),
        shift_type: shift_type || 'day',
        status: 'checked_in',
        note: note || ''
      });

      await attendance.save();

      // Emit socket event
      if (io && connectedUsers) {
        io.emit('attendance_update', {
          type: 'check_in',
          user_id,
          attendance
        });
      }

      res.json({ message: 'Chấm công vào thành công', attendance });
    } catch (err) {
      console.error('Check in error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Check out
  const checkOut = async (req, res) => {
    try {
      const { attendance_id, check_out, note } = req.body;

      if (!attendance_id || !check_out) {
        return res.status(400).json({ message: 'Thiếu thông tin check-out.' });
      }

      const attendance = await Attendance.findById(attendance_id);

      if (!attendance) {
        return res.status(404).json({ message: 'Không tìm thấy bản ghi chấm công.' });
      }

      if (attendance.status === 'checked_out') {
        return res.status(400).json({ message: 'Đã chấm công ra rồi.' });
      }

      const checkOutTime = new Date(check_out);
      const checkInTime = new Date(attendance.check_in);

      // Calculate total hours
      const totalHours = (checkOutTime - checkInTime) / (1000 * 60 * 60);

      // Calculate overtime hours (assuming 8 hours is standard)
      const overtimeHours = Math.max(0, totalHours - 8);

      attendance.check_out = checkOutTime;
      attendance.total_hours = Math.round(totalHours * 100) / 100;
      attendance.overtime_hours = Math.round(overtimeHours * 100) / 100;
      attendance.status = 'checked_out';
      if (note) {
        attendance.note = note;
      }

      await attendance.save();

      // Emit socket event
      if (io && connectedUsers) {
        io.emit('attendance_update', {
          type: 'check_out',
          user_id: attendance.user_id,
          attendance
        });
      }

      res.json({ message: 'Chấm công ra thành công', attendance });
    } catch (err) {
      console.error('Check out error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  // Check in show (for fulltime employees)
  const checkInShow = async (req, res) => {
    try {
      const user_id = req.session.user.id;
      const { date, note } = req.body;

      if (!date) {
        return res.status(400).json({ message: 'Thiếu ngày.' });
      }

      // Check if already checked in show today
      const checkInDate = new Date(date);
      checkInDate.setHours(0, 0, 0, 0);
      const endDate = new Date(checkInDate);
      endDate.setHours(23, 59, 59, 999);

      const existingRecord = await Attendance.findOne({
        user_id,
        date: { $gte: checkInDate, $lte: endDate }
      });

      if (existingRecord) {
        return res.status(400).json({ 
          message: 'Bạn đã có bản ghi chấm công cho ngày này.' 
        });
      }

      const now = new Date();
      const attendance = new Attendance({
        user_id,
        date: new Date(date),
        check_in: now,
        check_out: now,
        total_hours: 8, // Default 8 hours for show attendance
        shift_type: 'day',
        status: 'checked_out',
        note: note || 'Chấm công show'
      });

      await attendance.save();

      // Emit socket event
      if (io && connectedUsers) {
        io.emit('attendance_update', {
          type: 'check_in_show',
          user_id,
          attendance
        });
      }

      res.json({ message: 'Chấm công show thành công', attendance });
    } catch (err) {
      console.error('Check in show error:', err);
      res.status(500).json({ message: err.message || 'Lỗi server' });
    }
  };

  return {
    getMyAttendanceByDate,
    getMyAttendanceByMonth,
    getMyAttendanceByWeek,
    getFulltimeAttendanceByDate,
    getFulltimeAttendanceByMonth,
    getFulltimeAttendanceByWeek,
    getAdminAttendanceByMonth,
    getMyDates,
    checkIn,
    checkOut,
    checkInShow
  };
};
