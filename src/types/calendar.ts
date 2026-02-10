export type EventType = 'lecture' | 'lab' | 'exam' | 'holiday' | 'meeting' | 'other';

export interface CalendarEvent {
  id: string;
  title: string;
  type: EventType;
  subjectCode?: string;
  subjectName?: string;
  facultyCode?: string;
  facultyName?: string;
  department: string;
  semester?: string;
  year?: string;
  date: Date;
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
  isRecurring: boolean;
  recurrenceRule?: string; // For recurring events
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarView {
  type: 'month' | 'week' | 'day';
  currentDate: Date;
}

export interface EventFormData {
  title: string;
  type: EventType;
  subjectCode?: string;
  subjectName?: string;
  facultyCode?: string;
  facultyName?: string;
  department: string;
  semester?: string;
  year?: string;
  date: Date;
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
}

export const EVENT_TYPE_COLORS: Record<EventType, string> = {
  lecture: '#5B6CFF',
  lab: '#22D3EE',
  exam: '#EF4444',
  holiday: '#10B981',
  meeting: '#8B5CF6',
  other: '#F59E0B'
};

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  lecture: 'Lecture',
  lab: 'Lab Session',
  exam: 'Exam',
  holiday: 'Holiday',
  meeting: 'Meeting',
  other: 'Other Event'
};
