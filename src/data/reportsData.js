export const reportsData = {
  attendance: {
    overall: {
      totalStudents: 156,
      averageAttendance: 87.5,
      presentToday: 136,
      absentToday: 20
    },
    byDepartment: [
      { name: 'Computer Science', attendance: 92, students: 45 },
      { name: 'Electronics', attendance: 88, students: 38 },
      { name: 'Mechanical', attendance: 85, students: 42 },
      { name: 'Civil', attendance: 90, students: 31 }
    ],
    weeklyTrend: [
      { day: 'Mon', attendance: 92 },
      { day: 'Tue', attendance: 88 },
      { day: 'Wed', attendance: 85 },
      { day: 'Thu', attendance: 90 },
      { day: 'Fri', attendance: 87 },
      { day: 'Sat', attendance: 78 },
      { day: 'Sun', attendance: 0 }
    ]
  },
  fee: {
    summary: {
      totalCollected: 160000,
      totalPending: 140000,
      studentsWithPending: 5
    },
    byStatus: [
      { status: 'Paid', count: 1, amount: 50000 },
      { status: 'Partially Paid', count: 4, amount: 110000 },
      { status: 'Pending', count: 1, amount: 50000 }
    ]
  },
  academic: {
    subjects: [
      { code: 'IDS', name: 'Introduction to Data Science', enrolled: 45, averageGrade: 'B+' },
      { code: 'PAI', name: 'Principles of AI', enrolled: 42, averageGrade: 'A-' },
      { code: 'SMDS', name: 'Statistical Methods', enrolled: 38, averageGrade: 'B' }
    ],
    performance: {
      excellent: 25,
      good: 35,
      average: 30,
      needsImprovement: 10
    }
  }
};

export const getAttendanceReport = () => {
  return reportsData.attendance;
};

export const getFeeReport = () => {
  return reportsData.fee;
};

export const getAcademicReport = () => {
  return reportsData.academic;
};

export const getAllReports = () => {
  return reportsData;
};
