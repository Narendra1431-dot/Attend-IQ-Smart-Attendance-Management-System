import { TimeSlot, SubjectFaculty, Timetable, TimetableSlot, AcademicScheduleItem } from '@/types/timetable';

// Fixed time slots
export const FIXED_TIME_SLOTS: TimeSlot[] = [
  { id: '1', startTime: '09:30', endTime: '10:20' },
  { id: '2', startTime: '10:20', endTime: '11:10' },
  { id: '3', startTime: '11:10', endTime: '12:00' },
  { id: '4', startTime: '12:00', endTime: '12:50' },
  { id: 'lunch', startTime: '12:50', endTime: '13:40', isLunchBreak: true },
  { id: '5', startTime: '13:40', endTime: '14:30' },
  { id: '6', startTime: '14:30', endTime: '15:20' },
  { id: '7', startTime: '15:20', endTime: '16:10' }
];

// Fixed working days
export const WORKING_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Pre-defined subjects and faculty mappings
export const SUBJECT_FACULTY_MAPPING: SubjectFaculty[] = [
  { subjectCode: 'IDS', subjectName: 'Introduction Through Data Science', facultyCode: 'KYK', type: 'Theory' },
  { subjectCode: 'PAI', subjectName: 'Principles of Artificial Intelligence', facultyCode: 'DRD', type: 'Theory' },
  { subjectCode: 'SMDS', subjectName: 'Statistical Methods of Data Science', facultyCode: 'SVP', type: 'Theory' },
  { subjectCode: 'DL&CO', subjectName: 'Digital Logic & Computer Organization', facultyCode: 'AAA', type: 'Theory' },
  { subjectCode: 'MEFA', subjectName: 'Managerial Economics & Financial Accounting', facultyCode: 'YDA', type: 'Theory' },
  { subjectCode: 'AIL', subjectName: 'AI Lab', facultyCode: 'SIP', type: 'Lab' },
  { subjectCode: 'DSL', subjectName: 'DS Using Python Lab', facultyCode: 'KYK', type: 'Lab' },
  { subjectCode: 'FSTL', subjectName: 'Full Stack Lab', facultyCode: 'AAA', type: 'Lab' },
  { subjectCode: 'DTI', subjectName: 'Design Thinking & Innovation', facultyCode: 'KYK', type: 'Theory' },
  { subjectCode: 'CRT', subjectName: 'CRT Classes', facultyCode: 'KYK', type: 'CRT' }
];

// Institution details
export const INSTITUTION_CONFIG = {
  department: 'CSE – Artificial Intelligence and Data Science',
  batch: '2024–2028',
  academicYear: '2025–26',
  year: 'II Year',
  semester: 'II Semester'
};

// Faculty details mapping
export const FACULTY_DETAILS = {
  KYK: 'Dr. K. Y. Krishna',
  DRD: 'Dr. D. R. Dinesh',
  SVP: 'Dr. S. V. Prasad',
  AAA: 'Dr. A. A. Arun',
  YDA: 'Dr. Y. D. Anjaneyulu',
  SIP: 'Dr. S. I. Prasad'
};

// Generate automatic timetable (now hardcoded to match provided JSON)
export function generateAutomaticTimetable(): Timetable {
  try {
    console.log('Generating timetable...');

    // Hardcoded timetable data based on provided JSON
    const timetableData = {
      department: "CSE – Artificial Intelligence and Data Science",
      batch: "2024–2028",
      academicYear: "2025–26",
      semester: "II Year – II Semester",
      workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      timeSlots: [
        { slot: 1, start: "09:30", end: "10:20" },
        { slot: 2, start: "10:20", end: "11:10" },
        { slot: 3, start: "11:10", end: "12:00" },
        { slot: 4, start: "12:00", end: "12:50" },
        { slot: "LUNCH", start: "12:50", end: "13:40" },
        { slot: 5, start: "13:40", end: "14:30" },
        { slot: 6, start: "14:30", end: "15:20" },
        { slot: 7, start: "15:20", end: "16:10" }
      ],
      subjects: [
        { code: "IDS", name: "Introduction Through Data Science", type: "Theory", faculty: "KYK" },
        { code: "PAI", name: "Principles of Artificial Intelligence", type: "Theory", faculty: "DRD" },
        { code: "SMDS", name: "Statistical Methods of Data Science", type: "Theory", faculty: "SVP" },
        { code: "DL&CO", name: "Digital Logic & Computer Organization", type: "Theory", faculty: "AAA" },
        { code: "MEFA", name: "Managerial Economics & Financial Accounting", type: "Theory", faculty: "YDA" },
        { code: "AIL", name: "AI Lab", type: "Lab", faculty: "SIP", duration: 3 },
        { code: "DSL", name: "DS Using Python Lab", type: "Lab", faculty: "KYK", duration: 3 },
        { code: "FSTL", name: "Full Stack Lab", type: "Lab", faculty: "AAA", duration: 3 },
        { code: "DTI", name: "Design Thinking & Innovation", type: "Theory", faculty: "KYK" },
        { code: "CRT", name: "CRT Classes", type: "CRT", faculty: "KYK" }
      ],
      timetable: {
        "Monday": [
          { slot: 1, subject: "IDS", faculty: "KYK" },
          { slot: 2, subject: "PAI", faculty: "DRD" },
          { slot: 3, subject: "SMDS", faculty: "SVP" },
          { slot: 4, subject: "DL&CO", faculty: "AAA" },
          { slot: "LUNCH" },
          { slot: 5, subject: "AIL", faculty: "SIP", labBlock: true },
          { slot: 6, subject: "AIL", faculty: "SIP", labBlock: true },
          { slot: 7, subject: "AIL", faculty: "SIP", labBlock: true }
        ],
        "Tuesday": [
          { slot: 1, subject: "PAI", faculty: "DRD" },
          { slot: 2, subject: "IDS", faculty: "KYK" },
          { slot: 3, subject: "MEFA", faculty: "YDA" },
          { slot: 4, subject: "DTI", faculty: "KYK" },
          { slot: "LUNCH" },
          { slot: 5, subject: "DSL", faculty: "KYK", labBlock: true },
          { slot: 6, subject: "DSL", faculty: "KYK", labBlock: true },
          { slot: 7, subject: "DSL", faculty: "KYK", labBlock: true }
        ],
        "Wednesday": [
          { slot: 1, subject: "SMDS", faculty: "SVP" },
          { slot: 2, subject: "DL&CO", faculty: "AAA" },
          { slot: 3, subject: "PAI", faculty: "DRD" },
          { slot: 4, subject: "MEFA", faculty: "YDA" },
          { slot: "LUNCH" },
          { slot: 5, subject: "CRT", faculty: "KYK" },
          { slot: 6, subject: "CRT", faculty: "KYK" },
          { slot: 7, subject: "DTI", faculty: "KYK" }
        ],
        "Thursday": [
          { slot: 1, subject: "IDS", faculty: "KYK" },
          { slot: 2, subject: "SMDS", faculty: "SVP" },
          { slot: 3, subject: "DL&CO", faculty: "AAA" },
          { slot: 4, subject: "MEFA", faculty: "YDA" },
          { slot: "LUNCH" },
          { slot: 5, subject: "FSTL", faculty: "AAA", labBlock: true },
          { slot: 6, subject: "FSTL", faculty: "AAA", labBlock: true },
          { slot: 7, subject: "FSTL", faculty: "AAA", labBlock: true }
        ],
        "Friday": [
          { slot: 1, subject: "PAI", faculty: "DRD" },
          { slot: 2, subject: "IDS", faculty: "KYK" },
          { slot: 3, subject: "SMDS", faculty: "SVP" },
          { slot: 4, subject: "DTI", faculty: "KYK" },
          { slot: "LUNCH" },
          { slot: 5, subject: "MEFA", faculty: "YDA" },
          { slot: 6, subject: "CRT", faculty: "KYK" },
          { slot: 7, subject: "CRT", faculty: "KYK" }
        ],
        "Saturday": [
          { slot: 1, subject: "DL&CO", faculty: "AAA" },
          { slot: 2, subject: "MEFA", faculty: "YDA" },
          { slot: 3, subject: "IDS", faculty: "KYK" },
          { slot: 4, subject: "PAI", faculty: "DRD" },
          { slot: "LUNCH" },
          { slot: 5, subject: "DTI", faculty: "KYK" },
          { slot: 6, subject: "CRT", faculty: "KYK" },
          { slot: 7, subject: "CRT", faculty: "KYK" }
        ],
        "Sunday": [
          { slot: 1, subject: "SMDS", faculty: "SVP" },
          { slot: 2, subject: "DL&CO", faculty: "AAA" },
          { slot: 3, subject: "PAI", faculty: "DRD" },
          { slot: 4, subject: "MEFA", faculty: "YDA" },
          { slot: "LUNCH" },
          { slot: 5, subject: "DTI", faculty: "KYK" },
          { slot: 6, subject: "CRT", faculty: "KYK" },
          { slot: 7, subject: "CRT", faculty: "KYK" }
        ]
      }
    };

    // Transform to Timetable interface
    const slots: TimetableSlot[] = [];
    Object.entries(timetableData.timetable).forEach(([day, daySlots]) => {
      daySlots.forEach(slotData => {
        if (slotData.slot !== "LUNCH") {
          // Handle case mismatch for lunch slot
          const slotId = slotData.slot === "LUNCH" ? "lunch" : slotData.slot.toString();
          const timeSlot = FIXED_TIME_SLOTS.find(ts => ts.id === slotId);
          if (!timeSlot) {
            console.error(`Time slot ${slotData.slot} not found for day ${day}`);
            return;
          }
          const subject = SUBJECT_FACULTY_MAPPING.find(s => s.subjectCode === slotData.subject);
          if (!subject) {
            console.error(`Subject ${slotData.subject} not found for day ${day}, slot ${slotData.slot}`);
            return;
          }
          slots.push({
            day,
            timeSlot,
            subjectCode: subject.subjectCode,
            subjectName: subject.subjectName,
            facultyCode: subject.facultyCode,
            type: subject.type,
            department: timetableData.department,
            semester: timetableData.semester,
            year: INSTITUTION_CONFIG.year
          });
        }
      });
    });

    console.log('Timetable generated successfully.');
    return {
      id: `timetable-${Date.now()}`,
      department: timetableData.department,
      batch: timetableData.batch,
      academicYear: timetableData.academicYear,
      semester: timetableData.semester,
      year: INSTITUTION_CONFIG.year,
      workingDays: timetableData.workingDays,
      timeSlots: FIXED_TIME_SLOTS,
      subjects: SUBJECT_FACULTY_MAPPING,
      slots,
      generatedAt: new Date()
    };
  } catch (error) {
    console.error('Error generating timetable:', error);
    throw error;
  }
}

// Generate unified academic schedule data source
export function generateAcademicSchedule(): AcademicScheduleItem[] {
  const timetable = generateAutomaticTimetable();
  const scheduleItems: AcademicScheduleItem[] = [];

  // Get current week dates
  const startOfWeek = new Date();
  const dayOfWeek = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - dayOfWeek;
  startOfWeek.setDate(diff);

  // Map days to dates for current week
  const dayToDateMap: { [key: string]: string } = {};
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  days.forEach((day, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    dayToDateMap[day] = date.toISOString().split('T')[0];
  });

  timetable.slots.forEach((slot, index) => {
    const date = dayToDateMap[slot.day];
    if (!date) return;

    // Calculate duration
    const startTime = new Date(`2000-01-01T${slot.timeSlot.startTime}`);
    const endTime = new Date(`2000-01-01T${slot.timeSlot.endTime}`);
    const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60);

    // Determine room/lab based on type
    const roomOrLab = slot.type === 'Lab' ? 'Lab Room' : 'Classroom';

    // Determine status (simplified logic)
    const now = new Date();
    const slotDateTime = new Date(`${date}T${slot.timeSlot.startTime}`);
    let status: 'Scheduled' | 'Active' | 'Completed' = 'Scheduled';

    if (slotDateTime < now) {
      const endDateTime = new Date(`${date}T${slot.timeSlot.endTime}`);
      status = endDateTime < now ? 'Completed' : 'Active';
    }

    scheduleItems.push({
      id: `academic-${slot.day}-${slot.timeSlot.id}-${slot.subjectCode}-${index}`,
      date,
      day: slot.day,
      type: slot.type === 'Lab' ? 'Lab' : 'Class',
      subject: slot.subjectName,
      facultyName: FACULTY_DETAILS[slot.facultyCode] || slot.facultyCode,
      startTime: slot.timeSlot.startTime,
      endTime: slot.timeSlot.endTime,
      duration,
      roomOrLab,
      department: slot.department,
      semester: slot.semester,
      status
    });
  });

  return scheduleItems;
}

// Get schedule items for a specific date
export function getScheduleForDate(date: string): AcademicScheduleItem[] {
  const allItems = generateAcademicSchedule();
  return allItems.filter(item => item.date === date);
}

// Get schedule items for a specific week (Monday to Sunday)
export function getScheduleForWeek(startDate: Date): AcademicScheduleItem[] {
  const allItems = generateAcademicSchedule();
  const weekStart = new Date(startDate);
  const dayOfWeek = weekStart.getDay();
  const diff = weekStart.getDate() - dayOfWeek;
  weekStart.setDate(diff);

  const weekDates = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    weekDates.push(date.toISOString().split('T')[0]);
  }

  return allItems.filter(item => weekDates.includes(item.date));
}
