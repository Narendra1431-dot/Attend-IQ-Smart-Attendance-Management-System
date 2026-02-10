import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Clock, User, MapPin, BookOpen, CalendarDays, CalendarRange, Calendar as CalendarIcon, Beaker } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo } from 'react';
import { generateAcademicSchedule, getScheduleForDate, getScheduleForWeek } from '@/data/timetableData';
import { useAuth } from '@/contexts/MockAuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AcademicScheduleItem } from '@/types/academic';

type ViewType = 'month' | 'week' | 'day';

const DynamicCalendar = () => {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState<ViewType>('month');
  const [selectedItem, setSelectedItem] = useState<AcademicScheduleItem | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(new Date());

  // Generate academic schedule data
  const academicSchedule = useMemo(() => generateAcademicSchedule(), []);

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
      days.push(day);
    }

    return days;
  };

  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;

    const weekDays = [];
    for (let i = 1; i < 7; i++) { // Start from Monday (i=1) to Saturday (i=6)
      const weekDate = new Date(startOfWeek);
      weekDate.setDate(diff + i);
      weekDays.push({
        date: weekDate.getDate(),
        fullDate: new Date(weekDate),
        isCurrentMonth: weekDate.getMonth() === date.getMonth()
      });
    }
    return weekDays;
  };

  const getDaySchedule = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return academicSchedule.filter(item => item.date === dateString);
  };

  const getScheduleForMonthDay = (day: number) => {
    if (!day) return [];

    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return getDaySchedule(date);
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
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setDate(prev.getDate() - 7);
      } else {
        newDate.setDate(prev.getDate() + 7);
      }
      return newDate;
    });
  };

  const days = getDaysInMonth(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = getWeekDays(currentDate);
  const weekSchedule = getScheduleForWeek(currentDate);
  const daySchedule = getDaySchedule(selectedDay);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm"
    >
      <Card className="bg-white/80 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            📅 Academic Calendar Dashboard
          </CardTitle>
          <div className="flex items-center space-x-4">
            {/* View Toggle Buttons */}
            <div className="flex items-center bg-white/20 rounded-lg p-1 backdrop-blur-sm">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewType === 'month'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewType('month')}
              >
                <CalendarIcon className="h-4 w-4 inline mr-1" />
                Month
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewType === 'week'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewType('week')}
              >
                <CalendarRange className="h-4 w-4 inline mr-1" />
                Week
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewType === 'day'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`}
                onClick={() => setViewType('day')}
              >
                <CalendarDays className="h-4 w-4 inline mr-1" />
                Day
              </motion.button>
            </div>

            <div className="flex items-center space-x-2">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => viewType === 'month' ? navigateMonth('prev') : navigateWeek('prev')}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                  ⬅️
                </Button>
              </motion.div>
              <span className="text-lg font-bold min-w-[140px] text-center text-white drop-shadow-lg">
                {viewType === 'month'
                  ? `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()} 📆`
                  : viewType === 'week'
                  ? `Week of ${currentDate.toLocaleDateString()} 📅`
                  : `${selectedDay.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
                }
              </span>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => viewType === 'month' ? navigateMonth('next') : navigateWeek('next')}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                >
                  ➡️
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Month View */}
          {viewType === 'month' && (
            <motion.div
              className="grid grid-cols-7 gap-2 mb-6 bg-gradient-to-br from-white/40 to-gray-50/40 p-4 rounded-xl backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Day headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, dayIndex) => (
                <motion.div
                  key={day}
                  className="p-3 text-center text-sm font-bold bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-800 rounded-lg shadow-sm"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: dayIndex * 0.05 }}
                  whileHover={{ scale: 1.05, backgroundColor: '#e0e7ff' }}
                >
                  {day} 📅
                </motion.div>
              ))}

              {/* Calendar days */}
              {days.map((day, index) => {
                const schedule = getScheduleForMonthDay(day || 0);
                const isToday = day === new Date().getDate() &&
                              currentDate.getMonth() === new Date().getMonth() &&
                              currentDate.getFullYear() === new Date().getFullYear();
                const isSunday = day && new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getDay() === 0;

                return (
                  <motion.div
                    key={index}
                    className={`p-3 min-h-[70px] border-2 rounded-xl transition-all duration-300 ${
                      day
                        ? `hover:shadow-lg hover:scale-105 cursor-pointer ${
                            isToday
                              ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-yellow-400 shadow-yellow-200'
                              : isSunday
                              ? 'bg-gradient-to-br from-red-100 to-pink-100 border-red-400 shadow-red-200'
                              : 'bg-white/60 hover:bg-white/80 border-gray-200'
                          }`
                        : 'border-transparent'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                    whileHover={day ? { y: -2, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } : {}}
                    whileTap={day ? { scale: 0.95 } : {}}
                    onClick={() => {
                      if (day) {
                        const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                        setSelectedDay(clickedDate);
                        setViewType('day');
                      }
                    }}
                  >
                    {day && (
                      <>
                        <motion.div
                          className={`text-sm font-bold mb-2 ${
                            isToday
                              ? 'text-yellow-800 animate-bounce'
                              : isSunday
                              ? 'text-red-800'
                              : 'text-gray-700'
                          }`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2, delay: index * 0.02 + 0.1 }}
                        >
                          {day} {isToday && '⭐'} {isSunday && '🏖️'}
                        </motion.div>
                        {isSunday ? (
                          <motion.div
                            className="text-xs text-red-600 font-semibold bg-red-100 px-2 py-1 rounded-full text-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.02 + 0.2 }}
                          >
                            Holiday 🏖️
                          </motion.div>
                        ) : (
                          <div className="space-y-1">
                            {schedule.slice(0, 2).map((item, itemIndex) => (
                              <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.02 + itemIndex * 0.1 }}
                              >
                                <Badge
                                  variant="secondary"
                                  className={`text-xs px-2 py-1 font-semibold ${
                                    item.type === 'Lab'
                                      ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                                      : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                                  }`}
                                >
                                  {item.subject.split(' ')[0]} {item.type === 'Lab' ? '🧪' : '📚'}
                                </Badge>
                              </motion.div>
                            ))}
                            {schedule.length > 2 && (
                              <motion.div
                                className="text-xs text-purple-600 font-semibold bg-purple-100 px-2 py-1 rounded-full"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.02 + 0.3 }}
                              >
                                +{schedule.length - 2} more ✨
                              </motion.div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Week View */}
          {viewType === 'week' && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-7 gap-2">
                {/* Time column header */}
                <div className="p-3 text-center text-sm font-bold bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-800 rounded-lg shadow-sm">
                  Time 📅
                </div>
                {/* Day headers */}
                {weekDays.map((weekDay, index) => (
                  <motion.div
                    key={index}
                    className="p-3 text-center text-sm font-bold bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-800 rounded-lg shadow-sm"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    {weekDay.fullDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </motion.div>
                ))}

                {/* Time slots */}
                {['09:30', '10:20', '11:10', '12:00', '13:40', '14:30', '15:20'].map((time, timeIndex) => (
                  <>
                    {/* Time label */}
                    <div className="p-3 text-center text-sm font-medium bg-gray-50 rounded-lg border">
                      {time}
                    </div>
                    {/* Day slots */}
                    {weekDays.map((weekDay, dayIndex) => {
                      const daySchedule = weekSchedule.filter(item =>
                        item.date === weekDay.fullDate.toISOString().split('T')[0] &&
                        item.startTime === time
                      );

                      return (
                        <motion.div
                          key={`${timeIndex}-${dayIndex}`}
                          className="p-2 min-h-[60px] border-2 rounded-lg transition-all duration-300 bg-white/60 hover:bg-white/80 cursor-pointer"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: (timeIndex * 7 + dayIndex) * 0.02 }}
                          whileHover={{ scale: 1.05, boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            if (daySchedule.length > 0) {
                              setSelectedItem(daySchedule[0]);
                              setIsDetailsModalOpen(true);
                            }
                          }}
                        >
                          {daySchedule.map((item) => (
                            <Badge
                              key={item.id}
                              variant="secondary"
                              className={`text-xs px-2 py-1 font-semibold w-full ${
                                item.type === 'Lab'
                                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                              }`}
                            >
                              {item.subject.split(' ')[0]} {item.type === 'Lab' ? '🧪' : '📚'}
                            </Badge>
                          ))}
                        </motion.div>
                      );
                    })}
                  </>
                ))}
              </div>
            </motion.div>
          )}

          {/* Day View */}
          {viewType === 'day' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {daySchedule.length > 0 ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">📚 Classes for {selectedDay.toLocaleDateString('en-US', { weekday: 'long' })}</h3>
                  {daySchedule.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`p-4 rounded-lg border shadow-sm ${
                        item.status === 'Active'
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                          : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200'
                      }`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex items-center gap-2">
                          {item.type === 'Lab' ? <Beaker className="h-5 w-5 text-purple-600" /> : <BookOpen className="h-5 w-5 text-blue-600" />}
                          <div>
                            <p className="font-semibold text-gray-800">{item.subject}</p>
                            <p className="text-sm text-gray-600">{item.type}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium text-gray-800">{item.facultyName}</p>
                            <p className="text-sm text-gray-600">Faculty</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-purple-600" />
                          <div>
                            <p className="font-medium text-gray-800">
                              {item.startTime} - {item.endTime}
                            </p>
                            <p className="text-sm text-gray-600">{item.duration} mins</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-red-600" />
                          <div>
                            <p className="font-medium text-gray-800">{item.roomOrLab}</p>
                            <p className="text-sm text-gray-600">Location</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge
                          variant={item.status === 'Active' ? "default" : "secondary"}
                          className={`${
                            item.status === 'Active'
                              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white animate-pulse'
                              : item.status === 'Completed'
                              ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
                              : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                          }`}
                        >
                          {item.status === 'Active' ? '🔥 Active Session' : item.status === 'Completed' ? '✅ Completed' : '📅 Scheduled'}
                        </Badge>
                        <div className="text-sm text-gray-600">
                          {item.department} • {item.semester}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg text-gray-600">No classes scheduled for this day</p>
                  <p className="text-sm text-gray-500">Enjoy your time off! 🎉</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Legend */}
          <motion.div
            className="flex items-center justify-center space-x-6 text-sm font-medium bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/30 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <motion.div
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-2 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
              <span className="text-blue-800 font-semibold">Class 📚</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-3 py-2 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full"></div>
              <span className="text-purple-800 font-semibold">Lab 🧪</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-2 bg-gradient-to-r from-green-100 to-emerald-100 px-3 py-2 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full animate-pulse"></div>
              <span className="text-green-800 font-semibold">Active 🔥</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-orange-100 px-3 py-2 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 border-3 border-yellow-500 rounded-full bg-gradient-to-r from-yellow-200 to-orange-200"></div>
              <span className="text-yellow-800 font-semibold">Today ⭐</span>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>

      {/* Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-2xl bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              📚 Class Details 📚
            </DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-6 p-6">
              {/* Class Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-xl"
              >
                <h3 className="text-xl font-bold text-blue-800">{selectedItem.subject}</h3>
                <p className="text-sm text-purple-600 mt-1">{selectedItem.type} Session</p>
              </motion.div>

              {/* Time & Location */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="font-semibold text-gray-700">Time</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {selectedItem.startTime} - {selectedItem.endTime}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Duration: {selectedItem.duration} minutes</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-5 w-5 text-red-500" />
                    <span className="font-semibold text-gray-700">Location</span>
                  </div>
                  <p className="text-sm text-gray-600">{selectedItem.roomOrLab}</p>
                </div>
              </motion.div>

              {/* Faculty & Department Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="h-5 w-5 text-green-500" />
                    <span className="font-semibold text-gray-700">Faculty</span>
                  </div>
                  <p className="text-sm text-gray-600">{selectedItem.facultyName}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="h-5 w-5 text-purple-500" />
                    <span className="font-semibold text-gray-700">Department</span>
                  </div>
                  <p className="text-sm text-gray-600">{selectedItem.department}</p>
                  <p className="text-xs text-gray-500">{selectedItem.semester}</p>
                </div>
              </motion.div>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <Badge
                  variant={selectedItem.status === 'Active' ? "default" : "secondary"}
                  className={`px-4 py-2 text-sm font-semibold ${
                    selectedItem.status === 'Active'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white animate-pulse'
                      : selectedItem.status === 'Completed'
                      ? 'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                  }`}
                >
                  {selectedItem.status === 'Active' ? '🔥 Active Session' : selectedItem.status === 'Completed' ? '✅ Completed' : '📅 Scheduled'}
                </Badge>
              </motion.div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default DynamicCalendar;
