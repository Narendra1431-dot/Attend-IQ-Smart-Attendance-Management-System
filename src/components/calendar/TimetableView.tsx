import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTimetable } from '@/contexts/TimetableContext';
import { TimeSlot, TimetableSlot } from '@/types/timetable';

const DAYS_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TimetableView: React.FC = () => {
  const { currentTimetable, generateTimetable, isGenerating, getSlotsForDay } = useTimetable();

  const handleGenerate = async () => {
    try {
      await generateTimetable();
    } catch (e) {
      console.error(e);
    }
  };

  if (!currentTimetable) {
    return (
      <div className="p-6">
        <div className="mb-4">
          <p className="text-gray-600">Click Generate Timetable to view schedule</p>
        </div>
        <Button onClick={handleGenerate} disabled={isGenerating} className="mb-4">
          {isGenerating ? 'Generating...' : 'Generate Timetable'}
        </Button>
      </div>
    );
  }

  const timeSlots = currentTimetable.timeSlots || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          📊 Academic Timetable
        </h2>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !!currentTimetable}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
          >
            {isGenerating ? '🔄 Generating...' : currentTimetable ? '✅ Generated' : '🚀 Generate Timetable'}
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="overflow-auto bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-inner"
      >
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
              <th className="border border-indigo-300 px-4 py-3 text-left font-bold text-lg">
                📅 Day / ⏰ Time
              </th>
              {timeSlots.map((ts: TimeSlot) => (
                <th key={ts.id} className="border border-indigo-300 px-4 py-3 text-left font-semibold">
                  {ts.startTime} - {ts.endTime}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS_ORDER.map((day, dayIndex) => {
              const slots = getSlotsForDay(day);
              return (
                <motion.tr
                  key={day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: dayIndex * 0.1 }}
                  className="hover:bg-indigo-50 transition-colors duration-200"
                >
                  <td className="border border-gray-200 px-4 py-3 font-bold bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800">
                    {day} 📚
                  </td>
                  {timeSlots.map((ts: TimeSlot) => {
                    const slot = slots.find((s: TimetableSlot) => s.timeSlot && s.timeSlot.id === ts.id);
                    return (
                      <motion.td
                        key={ts.id}
                        className="border border-gray-200 px-4 py-3 align-top hover:bg-green-50 transition-colors duration-200"
                        whileHover={{ scale: 1.02 }}
                      >
                        {slot ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            className={`text-sm p-2 rounded-lg shadow-sm ${
                              slot.type === 'Lab'
                                ? 'bg-gradient-to-br from-green-100 to-emerald-200 border border-green-300'
                                : 'bg-gradient-to-br from-blue-100 to-cyan-200 border border-blue-300'
                            }`}
                          >
                            <div className="font-bold text-gray-800 flex items-center gap-1">
                              {slot.type === 'Lab' ? '🧪' : '📖'} {slot.subjectCode}
                            </div>
                            <div className="text-xs text-gray-600 mt-1">{slot.subjectName}</div>
                            <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              👨‍🏫 {slot.facultyCode}
                            </div>
                            <div className={`text-xs font-semibold mt-1 ${
                              slot.type === 'Lab' ? 'text-green-700' : 'text-blue-700'
                            }`}>
                              {slot.type} Session
                            </div>
                          </motion.div>
                        ) : (
                          <div className="text-xs text-gray-400 flex items-center justify-center h-full">
                            🚫 Free
                          </div>
                        )}
                      </motion.td>
                    );
                  })}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};

export default TimetableView;
