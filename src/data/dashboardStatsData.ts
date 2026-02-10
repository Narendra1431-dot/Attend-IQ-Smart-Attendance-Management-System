export const dashboardStatsData = {
  totalStudents: 156,
  totalSessions: 48,
  averageAttendance: 87.5,
  activeSessions: 1,
};

export const getWeeklyAttendanceData = () => {
  return [
    { day: 'Mon', attendance: 92 },
    { day: 'Tue', attendance: 88 },
    { day: 'Wed', attendance: 85 },
    { day: 'Thu', attendance: 90 },
    { day: 'Fri', attendance: 87 },
    { day: 'Sat', attendance: 78 },
    { day: 'Sun', attendance: 0 },
  ];
};

export const getMonthlyTrend = () => {
  return [
    { week: 'Week 1', present: 145, absent: 11 },
    { week: 'Week 2', present: 148, absent: 8 },
    { week: 'Week 3', present: 140, absent: 16 },
    { week: 'Week 4', present: 152, absent: 4 },
  ];
};

export const getDepartmentStats = () => {
  return [
    { name: 'Computer Science', attendance: 92, students: 45 },
    { name: 'Electronics', attendance: 88, students: 38 },
    { name: 'Mechanical', attendance: 85, students: 42 },
    { name: 'Civil', attendance: 90, students: 31 },
  ];
};
