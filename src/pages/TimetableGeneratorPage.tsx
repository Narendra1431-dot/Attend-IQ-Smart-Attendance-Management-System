import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, BookOpen, Settings, Play, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useTimetable } from '@/contexts/TimetableContext';
import { useAuth } from '@/contexts/MockAuthContext';
import { WORKING_DAYS, FIXED_TIME_SLOTS, SUBJECT_FACULTY_MAPPING, FACULTY_DETAILS, INSTITUTION_CONFIG } from '@/data/timetableData';
import { TimetableSlot } from '@/types/timetable';

const TimetableGeneratorPage: React.FC = () => {
  const { user } = useAuth();
  const { currentTimetable, generateTimetable, isGenerating } = useTimetable();
  const [selectedDepartment, setSelectedDepartment] = useState(INSTITUTION_CONFIG.department);
  const [selectedSemester, setSelectedSemester] = useState(INSTITUTION_CONFIG.semester);

  const handleGenerateTimetable = () => {
    generateTimetable();
  };

  const getSlotsForDay = (day: string): TimetableSlot[] => {
    if (!currentTimetable) return [];
    return currentTimetable.slots.filter(slot => slot.day === day);
  };

  const getSlotForTime = (day: string, timeSlotId: string): TimetableSlot | undefined => {
    if (!currentTimetable) return undefined;
    return currentTimetable.slots.find(slot => slot.day === day && slot.timeSlot.id === timeSlotId);
  };

  if (user?.role !== 'admin') {
    return (
      <div className="container mx-auto p-6">
        <Card className="bg-[#12182B] border-[#5B6CFF]/20">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-white mb-4">Access Denied</h2>
            <p className="text-[#CBD5E1]">Only administrators can access the timetable generator.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Settings className="h-8 w-8" />
            Timetable Generator
          </h1>
          <p className="text-gray-600">Automatically generate academic timetables with conflict resolution</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleGenerateTimetable}
            disabled={isGenerating}
            className="flex items-center gap-2 bg-gradient-to-r from-[#5B6CFF] to-[#6C7BFF] hover:from-[#4A5BFF] hover:to-[#5B6CFF] text-white border-0"
          >
            <Play className="h-4 w-4" />
            {isGenerating ? 'Generating...' : 'Generate Timetable'}
          </Button>
          {currentTimetable && (
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          )}
        </div>
      </div>

      {/* Configuration */}
      <Card className="bg-[#12182B] border-[#5B6CFF]/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full p-2 bg-[#1A2033] border border-[#5B6CFF]/30 rounded-md text-white focus:border-[#5B6CFF] focus:outline-none"
              >
                <option value={INSTITUTION_CONFIG.department}>{INSTITUTION_CONFIG.department}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Semester</label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full p-2 bg-[#1A2033] border border-[#5B6CFF]/30 rounded-md text-white focus:border-[#5B6CFF] focus:outline-none"
              >
                <option value={INSTITUTION_CONFIG.semester}>{INSTITUTION_CONFIG.semester}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#5B6CFF]" />
              <span className="text-sm text-[#CBD5E1]">Working Days: {WORKING_DAYS.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#5B6CFF]" />
              <span className="text-sm text-[#CBD5E1]">Time Slots: {FIXED_TIME_SLOTS.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#5B6CFF]" />
              <span className="text-sm text-[#CBD5E1]">Subjects: {SUBJECT_FACULTY_MAPPING.length}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timetable Status */}
      {currentTimetable && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">Generated</Badge>
                <span className="text-sm text-green-700">
                  Timetable generated for {currentTimetable.department} - {currentTimetable.semester}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Timetable Grid */}
      {currentTimetable && (
        <Card className="bg-[#12182B] border-[#5B6CFF]/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Generated Timetable
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#5B6CFF]/20">
                    <TableHead className="text-[#CBD5E1] font-semibold">Time Slot</TableHead>
                    {WORKING_DAYS.map(day => (
                      <TableHead key={day} className="text-[#CBD5E1] font-semibold text-center">
                        {day}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {FIXED_TIME_SLOTS.map(timeSlot => (
                    <TableRow key={timeSlot.id} className="border-[#5B6CFF]/20">
                      <TableCell className="text-[#CBD5E1] font-medium">
                        <div className="flex flex-col">
                          <span className="text-sm">{timeSlot.startTime} - {timeSlot.endTime}</span>
                          {timeSlot.isLunchBreak && (
                            <Badge className="bg-orange-100 text-orange-800 text-xs mt-1 w-fit">
                              Lunch Break
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      {WORKING_DAYS.map(day => {
                        const slot = getSlotForTime(day, timeSlot.id);
                        return (
                          <TableCell key={`${day}-${timeSlot.id}`} className="text-center">
                            {slot ? (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-2 bg-[#1A2033] rounded border border-[#5B6CFF]/30"
                              >
                                <div className="space-y-1">
                                  <div className="font-semibold text-white text-sm">
                                    {slot.subjectCode}
                                  </div>
                                  <div className="text-xs text-[#CBD5E1]">
                                    {slot.subjectName}
                                  </div>
                                  <div className="flex items-center justify-center gap-1">
                                    <Users className="h-3 w-3 text-[#5B6CFF]" />
                                    <span className="text-xs text-[#6C7BFF] font-medium">
                                      {slot.facultyCode}
                                    </span>
                                  </div>
                                  <Badge
                                    className={`text-xs ${
                                      slot.type === 'Lab' ? 'bg-green-100 text-green-800' :
                                      slot.type === 'CRT' ? 'bg-purple-100 text-purple-800' :
                                      'bg-blue-100 text-blue-800'
                                    }`}
                                  >
                                    {slot.type}
                                  </Badge>
                                </div>
                              </motion.div>
                            ) : (
                              <div className="p-2 text-gray-500 text-xs">
                                {timeSlot.isLunchBreak ? '🍽️' : '-'}
                              </div>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Subject-Faculty Mapping */}
      <Card className="bg-[#12182B] border-[#5B6CFF]/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Subject-Faculty Mapping
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SUBJECT_FACULTY_MAPPING.map(subject => (
              <motion.div
                key={subject.subjectCode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-[#1A2033] rounded border border-[#5B6CFF]/30"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-sm">{subject.subjectCode}</span>
                    <Badge
                      className={`text-xs ${
                        subject.type === 'Lab' ? 'bg-green-100 text-green-800' :
                        subject.type === 'CRT' ? 'bg-purple-100 text-purple-800' :
                        'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {subject.type}
                    </Badge>
                  </div>
                  <div className="text-xs text-[#CBD5E1] line-clamp-2">
                    {subject.subjectName}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3 w-3 text-[#5B6CFF]" />
                    <span className="text-xs text-[#6C7BFF] font-medium">
                      {subject.facultyCode} - {FACULTY_DETAILS[subject.facultyCode]}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimetableGeneratorPage;
