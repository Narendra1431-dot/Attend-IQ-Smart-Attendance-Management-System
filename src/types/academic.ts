export interface AcademicScheduleItem {
  id: string;
  date: string; // YYYY-MM-DD
  day: string;
  type: 'Class' | 'Lab';
  subject: string;
  facultyName: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  roomOrLab: string;
  department: string;
  semester: string;
  status: 'Scheduled' | 'Active' | 'Completed';
}
