export const messagesData = [
  {
    id: 'msg1',
    sender: 'System',
    subject: 'Welcome to AttendIQ',
    content: 'Your account has been successfully set up. You can now manage attendance for your sessions.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
    type: 'system'
  },
  {
    id: 'msg2',
    sender: 'Admin User',
    subject: 'Session Reminder',
    content: 'Don\'t forget to generate QR codes for your upcoming sessions.',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    read: true,
    type: 'reminder'
  },
  {
    id: 'msg3',
    sender: 'Pranavi Sai',
    subject: 'Attendance Query',
    content: 'I was marked absent for CS201 lecture yesterday, but I was present. Can you please correct this?',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: false,
    type: 'student_query'
  },
  {
    id: 'msg4',
    sender: 'Faculty Meeting',
    subject: 'Monthly Meeting',
    content: 'Monthly faculty coordination meeting scheduled for tomorrow at 2 PM.',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    read: true,
    type: 'announcement'
  }
];

export const getUnreadMessages = () => {
  return messagesData.filter(msg => !msg.read);
};

export const getMessagesByType = (type) => {
  return messagesData.filter(msg => msg.type === type);
};

export const getAllMessages = () => {
  return messagesData;
};
