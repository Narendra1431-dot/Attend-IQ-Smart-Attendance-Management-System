// Frontend-only mock calendar events for demo (used by CalendarPage)
const now = new Date();

export const calendarEvents = [
  {
    id: 'event1',
    title: 'Data Structures - Lecture 15',
    description: 'Final lecture on advanced data structures',
    start: new Date(now.getTime() - 30 * 60 * 1000),
    end: new Date(now.getTime() + 30 * 60 * 1000),
    type: 'Class Session',
  },
  {
    id: 'event2',
    title: 'Operating Systems - Lab 8',
    description: 'Final lab session on OS concepts',
    start: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    end: new Date(now.getTime() - 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
    type: 'Lab Session',
  },
  {
    id: 'event3',
    title: 'Machine Learning - Tutorial 5',
    description: 'Neural networks and deep learning tutorial',
    start: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    end: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    type: 'Class Session',
  },
  {
    id: 'event9',
    title: 'Faculty Meeting',
    description: 'Monthly faculty coordination meeting',
    start: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
    end: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
    type: 'Event / Workshop',
  },
  {
    id: 'event18',
    title: 'Cultural Fest',
    description: 'Annual cultural festival and events',
    start: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000),
    end: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000),
    type: 'Event / Workshop',
  },
];

export default calendarEvents;
