import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  User,
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { CalendarEvent, CalendarView as CalendarViewType, EVENT_TYPE_COLORS, EVENT_TYPE_LABELS } from '@/types/calendar';
import { useAuth } from '@/contexts/MockAuthContext';
import { format, isToday, isSameDay, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

interface CalendarViewProps {
  events: CalendarEvent[];
  view: CalendarViewType;
  onViewChange: (view: CalendarViewType) => void;
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
  onEventEdit?: (event: CalendarEvent) => void;
  onEventDelete?: (event: CalendarEvent) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  view,
  onViewChange,
  onDateClick,
  onEventClick,
  onEventEdit,
  onEventDelete
}) => {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());

  const isCurrentTimeSlot = (date: Date, startTime: string, endTime: string) => {
    const now = new Date();
    if (!isSameDay(date, now)) return false;

    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();

    const currentTime = currentHour * 60 + currentMin;
    const slotStart = startHour * 60 + startMin;
    const slotEnd = endHour * 60 + endMin;

    return currentTime >= slotStart && currentTime <= slotEnd;
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const getWeekDays = (date: Date) => {
    const startOfWeekDate = startOfWeek(date, { weekStartsOn: 1 }); // Monday start
    const endOfWeekDate = endOfWeek(date, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: startOfWeekDate, end: endOfWeekDate });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const days = direction === 'prev' ? -7 : 7;
      return addDays(prev, days);
    });
  };

  const navigateDay = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const days = direction === 'prev' ? -1 : 1;
      return addDays(prev, days);
    });
  };

  const renderMonthView = () => {
    const days = getDaysInMonth(currentDate);
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold text-indigo-900">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('prev')}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              Today
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('next')}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day Headers */}
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="p-3 text-center text-gray-600 font-medium text-sm">
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {days.map((date, index) => {
            const dayEvents = date ? getEventsForDate(date) : [];
            const isCurrentDay = date && isToday(date);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: index * 0.01 }}
                className={`min-h-[120px] p-2 border rounded-lg cursor-pointer transition-all duration-200 ${
                  date
                    ? 'bg-white border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300'
                    : 'bg-transparent border-transparent'
                } ${isCurrentDay ? 'ring-2 ring-indigo-500 bg-indigo-50' : ''}`}
                onClick={() => date && onDateClick(date)}
              >
                {date && (
                  <>
                    <div className={`text-sm font-medium mb-2 ${isCurrentDay ? 'text-indigo-600' : 'text-gray-900'}`}>
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 3).map(event => (
                        <TooltipProvider key={event.id}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity truncate ${
                                  isCurrentTimeSlot(date, event.startTime, event.endTime) ? 'ring-2 ring-white' : ''
                                }`}
                                style={{ backgroundColor: EVENT_TYPE_COLORS[event.type] + '20', borderLeft: `3px solid ${EVENT_TYPE_COLORS[event.type]}` }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEventClick(event);
                                }}
                              >
                                <div className="font-medium truncate" style={{ color: EVENT_TYPE_COLORS[event.type] }}>
                                  {event.title}
                                </div>
                                <div className="text-gray-600 text-xs">
                                  {event.startTime} - {event.endTime}
                                </div>
                              </motion.div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <div className="space-y-1">
                                <div className="font-medium">{event.title}</div>
                                <div className="text-sm">{EVENT_TYPE_LABELS[event.type]}</div>
                                <div className="text-sm">{event.startTime} - {event.endTime}</div>
                                {event.location && <div className="text-sm">📍 {event.location}</div>}
                                {event.facultyName && <div className="text-sm">👨‍🏫 {event.facultyName}</div>}
                                {event.subjectName && <div className="text-sm">📚 {event.subjectName}</div>}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      ))}
                      {dayEvents.length > 3 && (
                        <div className="text-xs text-gray-500 text-center">
                          +{dayEvents.length - 3} more
                        </div>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDays = getWeekDays(currentDate);
    const timeSlots = [
      '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
    ];

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-indigo-900">
            Week of {format(weekDays[0], 'MMM d')} - {format(weekDays[6], 'MMM d, yyyy')}
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek('prev')}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              This Week
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek('next')}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Week Grid */}
        <div className="grid grid-cols-8 gap-1 min-h-[600px]">
          {/* Time Column */}
          <div className="space-y-1">
            <div className="h-12 p-2 text-center text-[#CBD5E1] font-medium">Time</div>
            {timeSlots.map(time => (
              <div key={time} className="h-20 p-2 text-center text-[#CBD5E1] text-sm border-t border-[#5B6CFF]/20">
                {time}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {weekDays.map(day => {
            const dayEvents = getEventsForDate(day);
            const isCurrentDay = isToday(day);

            return (
              <div key={day.toISOString()} className="space-y-1">
                <div className={`h-12 p-2 text-center font-medium text-sm ${isCurrentDay ? 'text-[#5B6CFF] bg-[#5B6CFF]/10 rounded' : 'text-white'}`}>
                  {format(day, 'EEE MMM d')}
                </div>
                {timeSlots.map(time => {
                  const hourEvents = dayEvents.filter(event => {
                    const eventHour = event.startTime.split(':')[0];
                    return eventHour === time.split(':')[0];
                  });

                  return (
                    <div
                      key={time}
                      className="h-20 p-1 border-t border-[#5B6CFF]/20 cursor-pointer hover:bg-[#1A2033]/50 transition-colors"
                      onClick={() => onDateClick(day)}
                    >
                      {hourEvents.map(event => (
                        <TooltipProvider key={event.id}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className={`text-xs p-1 rounded mb-1 cursor-pointer hover:opacity-80 transition-opacity ${
                                  isCurrentTimeSlot(day, event.startTime, event.endTime) ? 'ring-2 ring-white' : ''
                                }`}
                                style={{
                                  backgroundColor: EVENT_TYPE_COLORS[event.type] + '20',
                                  borderLeft: `3px solid ${EVENT_TYPE_COLORS[event.type]}`
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEventClick(event);
                                }}
                              >
                                <div className="font-medium truncate" style={{ color: EVENT_TYPE_COLORS[event.type] }}>
                                  {event.title}
                                </div>
                                <div className="text-gray-600">
                                  {event.startTime} - {event.endTime}
                                </div>
                              </motion.div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <div className="space-y-1">
                                <div className="font-medium">{event.title}</div>
                                <div className="text-sm">{EVENT_TYPE_LABELS[event.type]}</div>
                                <div className="text-sm">{event.startTime} - {event.endTime}</div>
                                {event.location && <div className="text-sm">📍 {event.location}</div>}
                                {event.facultyName && <div className="text-sm">👨‍🏫 {event.facultyName}</div>}
                                {event.subjectName && <div className="text-sm">📚 {event.subjectName}</div>}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      ))}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const dayEvents = getEventsForDate(currentDate);
    const isCurrentDay = isToday(currentDate);

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">
            {format(currentDate, 'EEEE, MMMM d, yyyy')}
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDay('prev')}
              className="border-[#5B6CFF]/30 text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
              className="border-[#5B6CFF]/30 text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
            >
              Today
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateDay('next')}
              className="border-[#5B6CFF]/30 text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-3">
          {dayEvents.length === 0 ? (
            <Card className="bg-[#1A2033] border-[#5B6CFF]/30">
              <CardContent className="p-6 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-[#CBD5E1]">No events scheduled for this day</p>
                {(user?.role === 'admin' || user?.role === 'faculty') && (
                  <Button
                    onClick={() => onDateClick(currentDate)}
                    className="mt-4 bg-gradient-to-r from-[#5B6CFF] to-[#6C7BFF] hover:from-[#4A5BFF] hover:to-[#5B6CFF] text-white border-0"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            dayEvents.map(event => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-lg border cursor-pointer hover:shadow-lg transition-all duration-200 ${
                  isCurrentTimeSlot(currentDate, event.startTime, event.endTime)
                    ? 'ring-2 ring-[#5B6CFF] bg-[#5B6CFF]/10'
                    : 'bg-[#1A2033] border-[#5B6CFF]/30'
                }`}
                onClick={() => onEventClick(event)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        style={{
                          backgroundColor: EVENT_TYPE_COLORS[event.type] + '20',
                          color: EVENT_TYPE_COLORS[event.type],
                          border: `1px solid ${EVENT_TYPE_COLORS[event.type]}`
                        }}
                      >
                        {EVENT_TYPE_LABELS[event.type]}
                      </Badge>
                      {isCurrentTimeSlot(currentDate, event.startTime, event.endTime) && (
                        <Badge className="bg-green-100 text-green-800 border-green-300">
                          Ongoing
                        </Badge>
                      )}
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-1">{event.title}</h4>
                    <div className="space-y-1 text-sm text-[#CBD5E1]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {event.startTime} - {event.endTime}
                      </div>
                      {event.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </div>
                      )}
                      {event.facultyName && (
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {event.facultyName}
                        </div>
                      )}
                      {event.subjectName && (
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          {event.subjectName}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEventClick(event);
                            }}
                            className="text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>View Details</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    {(user?.role === 'admin' || (user?.role === 'faculty' && event.createdBy === user.id)) && (
                      <>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEventEdit?.(event);
                                }}
                                className="text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Edit Event</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        {user?.role === 'admin' && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onEventDelete?.(event);
                                  }}
                                  className="text-red-400 hover:bg-red-500/10"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Delete Event</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <Card className="bg-white border-indigo-200 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-indigo-900 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Dynamic Calendar
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant={view.type === 'month' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onViewChange({ ...view, type: 'month' })}
              className={view.type === 'month' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border-indigo-200 text-indigo-600 hover:bg-indigo-50'}
            >
              Month
            </Button>
            <Button
              variant={view.type === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onViewChange({ ...view, type: 'week' })}
              className={view.type === 'week' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border-indigo-200 text-indigo-600 hover:bg-indigo-50'}
            >
              Week
            </Button>
            <Button
              variant={view.type === 'day' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onViewChange({ ...view, type: 'day' })}
              className={view.type === 'day' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border-indigo-200 text-indigo-600 hover:bg-indigo-50'}
            >
              Day
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {view.type === 'month' && renderMonthView()}
        {view.type === 'week' && renderWeekView()}
        {view.type === 'day' && renderDayView()}
      </CardContent>
    </Card>
  );
};

export default CalendarView;
