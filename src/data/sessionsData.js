export const sessionsData = [
  {
    id: 'sess1',
    name: 'Data Structures - Lecture 15',
    subject: 'Data Structures',
    facultyId: 'u1',
    facultyName: 'Yashoda Krishna',
    department: 'Computer Science',
    startTime: new Date(Date.now() - 30 * 60 * 1000),
    endTime: new Date(Date.now() + 30 * 60 * 1000),
    qrCode: 'QR_SESS1_ACTIVE',
    isActive: true,
    isLocked: false,
    createdAt: new Date(Date.now() - 35 * 60 * 1000),
    attendanceCount: 5,
    totalStudents: 6
  },
  {
    id: 'sess2',
    name: 'Operating Systems - Lab 8',
    subject: 'Operating Systems',
    facultyId: 'u1',
    facultyName: 'Yashoda Krishna',
    department: 'Computer Science',
    startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
    endTime: new Date(Date.now() - 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
    qrCode: 'QR_SESS2_ENDED',
    isActive: false,
    isLocked: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    attendanceCount: 6,
    totalStudents: 6
  },
  {
    id: 'sess3',
    name: 'Machine Learning - Tutorial 5',
    subject: 'Machine Learning',
    facultyId: 'u1',
    facultyName: 'Yashoda Krishna',
    department: 'Computer Science',
    startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    endTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    qrCode: 'QR_SESS3_ENDED',
    isActive: false,
    isLocked: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    attendanceCount: 5,
    totalStudents: 6
  }
];

export const getActiveSessions = () => {
  return sessionsData.filter(session => session.isActive);
};

export const getTodaysSessions = () => {
  const today = new Date();
  return sessionsData.filter(session => {
    const sessionDate = new Date(session.startTime);
    return sessionDate.toDateString() === today.toDateString();
  });
};

export const getSessionById = (id) => {
  return sessionsData.find(session => session.id === id);
};
