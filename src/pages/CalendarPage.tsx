import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import EventModal from '@/components/calendar/EventModal';
import TimetableView from '@/components/calendar/TimetableView';
import DynamicCalendar from '@/components/dashboard/DynamicCalendar';
import { useTimetable } from '@/contexts/TimetableContext';
import { useAuth } from '@/contexts/MockAuthContext';
import { CalendarEvent } from '@/types/calendar';
import { TimetableSlot } from '@/types/timetable';
import { FACULTY_DETAILS } from '@/data/timetableData';
import { calendarEvents as mockCalendarEvents } from '@/data/calendarEvents';

const CalendarPage: React.FC = () => {
  const { user } = useAuth();
  const { currentTimetable, generateTimetable, isGenerating } = useTimetable();
  const [calendarView, setCalendarView] = useState<CalendarViewType>({ type: 'month', currentDate: new Date() });
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | undefined>();
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [activeTab, setActiveTab] = useState<'calendar' | 'timetable'>('calendar');

  // Convert timetable slots to calendar events
  const timetableEvents = useMemo(() => {
    if (!currentTimetable) return [];

    const events: CalendarEvent[] = [];
    const startDate = new Date(); // Start from current week
    const dayOfWeek = startDate.getDay();
    const diff = startDate.getDate() - dayOfWeek;
    startDate.setDate(diff);

    currentTimetable.slots.forEach((slot: TimetableSlot) => {
    const dayIndex = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].indexOf(slot.day);
      if (dayIndex === -1) return;

      const eventDate = new Date(startDate);
      eventDate.setDate(startDate.getDate() + dayIndex);

      const event: CalendarEvent = {
        id: `timetable-${slot.day}-${slot.timeSlot.id}-${slot.subjectCode}`,
        title: `${slot.subjectCode} - ${slot.subjectName}`,
        type: slot.type === 'Lab' ? 'lab' : 'lecture',
        subjectCode: slot.subjectCode,
        subjectName: slot.subjectName,
        facultyCode: slot.facultyCode,
        facultyName: FACULTY_DETAILS[slot.facultyCode] || slot.facultyCode,
        department: slot.department,
        semester: slot.semester,
        year: slot.year,
        date: eventDate,
        startTime: slot.timeSlot.startTime,
        endTime: slot.timeSlot.endTime,
        location: slot.type === 'Lab' ? 'Lab Room' : 'Classroom',
        description: `${slot.type} session for ${slot.subjectName}`,
        isRecurring: true,
        createdBy: 'system',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      events.push(event);
    });

    return events;
  }, [currentTimetable]);

  // Combine timetable events with manual events
  useEffect(() => {
    setCalendarEvents(timetableEvents);
  }, [timetableEvents]);
  // Load calendar events from frontend mock file
  useEffect(() => {
    const formatted = mockCalendarEvents.map(ev => ({
      id: ev.id,
      title: ev.title,
      type: 'other' as const,
      subjectCode: '',
      subjectName: '',
      facultyCode: '',
      facultyName: '',
      department: '',
      semester: '',
      year: '',
      date: ev.start,
      startTime: ev.start.toTimeString().slice(0, 5),
      endTime: ev.end.toTimeString().slice(0, 5),
      location: '',
      description: ev.description,
      isRecurring: false,
      createdBy: 'system',
      createdAt: new Date(),
      updatedAt: new Date(),
    }));
    setCalendarEvents(prev => [...timetableEvents, ...formatted]);
  }, [timetableEvents]);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setEditingEvent(undefined);
    setIsEventModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent) => {
    // For timetable events, show details but don't allow editing
    if (event.createdBy === 'system') {
      // Show event details modal or tooltip
      console.log('Timetable event clicked:', event);
    } else {
      // For manual events, allow editing
      setEditingEvent(event);
      setIsEventModalOpen(true);
    }
  };

  const handleEventSave = (eventData: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingEvent) {
      // Update existing event
      setCalendarEvents(prev =>
        prev.map(event =>
          event.id === editingEvent.id
            ? { ...event, ...eventData, updatedAt: new Date() }
            : event
        )
      );
    } else {
      // Create new event
      const newEvent: CalendarEvent = {
        ...eventData,
        id: `event-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setCalendarEvents(prev => [...prev, newEvent]);
    }
  };

  const handleEventEdit = (event: CalendarEvent) => {
    setEditingEvent(event);
    setIsEventModalOpen(true);
  };

  const handleEventDelete = (event: CalendarEvent) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== event.id));
  };

  const handleGenerateTimetable = () => {
    generateTimetable();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex items-center justify-between bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
              📅 Academic Calendar & Timetable 🎓
            </h1>
            <p className="text-lg text-gray-700 mt-2">📚 View and manage your academic schedule, events, and timetable 📖</p>
          </div>
          <div className="flex gap-3">
            {(user?.role === 'admin' || user?.role === 'faculty') && activeTab === 'calendar' && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => {
                    setSelectedDate(new Date());
                    setEditingEvent(undefined);
                    setIsEventModalOpen(true);
                  }}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  ➕ Add Event
                </Button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20"
        >
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'calendar'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg animate-bounce'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('calendar')}
            >
              📅 Calendar View
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'timetable'
                  ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-lg animate-bounce'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('timetable')}
            >
              📊 Timetable View
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Timetable Status */}
      {currentTimetable && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-green-50 border-green-200 mt-3">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">Active</Badge>
                <span className="text-sm text-green-700">
                  Timetable generated for {currentTimetable.department} - {currentTimetable.semester}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Content by active tab */}
      {activeTab === 'calendar' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          {/* Dynamic Calendar Widget */}
          <div className="max-w-7xl mx-auto">
            <DynamicCalendar />
          </div>



          {/* Event Modal */}
          <EventModal
            isOpen={isEventModalOpen}
            onClose={() => setIsEventModalOpen(false)}
            onSave={handleEventSave}
            selectedDate={selectedDate}
            editingEvent={editingEvent}
            userRole={user?.role || 'student'}
            userFacultyCode={user?.facultyId}
          />
        </motion.div>
      ) : (
        <TimetableView />
      )}
    </div>
  );
};

export default CalendarPage;
