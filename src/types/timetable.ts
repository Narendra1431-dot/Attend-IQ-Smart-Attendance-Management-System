export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  isLunchBreak?: boolean;
}

export interface SubjectFaculty {
  subjectCode: string;
  subjectName: string;
  facultyCode: string;
  type: 'Theory' | 'Lab' | 'CRT';
}

export interface TimetableSlot {
  day: string;
  timeSlot: TimeSlot;
  subjectCode: string;
  subjectName: string;
  facultyCode: string;
  type: 'Theory' | 'Lab' | 'CRT';
  department: string;
  semester: string;
  year: string;
}

export interface Timetable {
  id: string;
  department: string;
  batch: string;
  academicYear: string;
  semester: string;
  year: string;
  workingDays: string[];
  timeSlots: TimeSlot[];
  subjects: SubjectFaculty[];
  slots: TimetableSlot[];
  generatedAt: Date;
}

export interface FacultySchedule {
  facultyCode: string;
  facultyName: string;
  slots: TimetableSlot[];
}

export interface DepartmentSchedule {
  department: string;
  semester: string;
  year: string;
  timetable: Timetable;
}
