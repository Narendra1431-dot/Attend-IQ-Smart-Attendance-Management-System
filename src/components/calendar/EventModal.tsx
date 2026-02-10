import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CalendarEvent, EventType, EVENT_TYPE_LABELS } from '@/types/calendar';
import { SUBJECT_FACULTY_MAPPING, FACULTY_DETAILS } from '@/data/timetableData';
import { format } from 'date-fns';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  selectedDate?: Date;
  editingEvent?: CalendarEvent;
  userRole: 'admin' | 'faculty' | 'student';
  userFacultyCode?: string;
}

const EVENT_TYPES: EventType[] = ['class', 'lab', 'crt', 'exam', 'holiday', 'workshop'];

const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  selectedDate,
  editingEvent,
  userRole,
  userFacultyCode,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'class' as EventType,
    subjectCode: '',
    facultyCode: '',
    department: '',
    semester: '',
    date: selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '',
    startTime: '',
    endTime: '',
    location: '',
    description: '',
  });

  useEffect(() => {
    if (editingEvent) {
      setFormData({
        title: editingEvent.title,
        type: editingEvent.type,
        subjectCode: editingEvent.subjectCode || '',
        facultyCode: editingEvent.facultyCode || '',
        department: editingEvent.department,
        semester: editingEvent.semester || '',
        date: format(editingEvent.date, 'yyyy-MM-dd'),
        startTime: editingEvent.startTime,
        endTime: editingEvent.endTime,
        location: editingEvent.location || '',
        description: editingEvent.description || '',
      });
    } else if (selectedDate) {
      setFormData(prev => ({
        ...prev,
        date: format(selectedDate, 'yyyy-MM-dd'),
        facultyCode: userRole === 'faculty' ? userFacultyCode || '' : '',
      }));
    }
  }, [editingEvent, selectedDate, userRole, userFacultyCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const startDateTime = new Date(`${formData.date}T${formData.startTime}`);
    const endDateTime = new Date(`${formData.date}T${formData.endTime}`);

    if (startDateTime >= endDateTime) {
      alert('End time must be after start time');
      return;
    }

    const eventData = {
      title: formData.title,
      type: formData.type,
      subjectCode: formData.subjectCode,
      facultyCode: formData.facultyCode,
      department: formData.department,
      semester: formData.semester,
      date: new Date(formData.date),
      startTime: formData.startTime,
      endTime: formData.endTime,
      location: formData.location,
      description: formData.description,
      isRecurring: false,
      createdBy: userRole,
    };

    onSave(eventData);
    onClose();
  };

  const handleSubjectChange = (subjectCode: string) => {
    const subject = SUBJECT_FACULTY_MAPPING.find(s => s.subjectCode === subjectCode);
    setFormData(prev => ({
      ...prev,
      subjectCode,
      facultyCode: subject ? subject.facultyCode : prev.facultyCode,
    }));
  };

  const isReadOnly = userRole === 'student';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {editingEvent ? 'Edit Event' : 'Create New Event'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
                disabled={isReadOnly}
              />
            </div>

            <div>
              <Label htmlFor="type">Event Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: EventType) => setFormData(prev => ({ ...prev, type: value }))}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPES.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Select
                value={formData.subjectCode}
                onValueChange={handleSubjectChange}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECT_FACULTY_MAPPING.map(subject => (
                    <SelectItem key={subject.subjectCode} value={subject.subjectCode}>
                      {subject.subjectCode} - {subject.subjectName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="faculty">Faculty</Label>
              <Select
                value={formData.facultyCode}
                onValueChange={(value) => setFormData(prev => ({ ...prev, facultyCode: value }))}
                disabled={isReadOnly || userRole === 'faculty'}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select faculty" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(FACULTY_DETAILS).map(([code, name]) => (
                    <SelectItem key={code} value={code}>
                      {code} - {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                placeholder="e.g., CSE - AI & DS"
                disabled={isReadOnly}
              />
            </div>

            <div>
              <Label htmlFor="semester">Semester</Label>
              <Input
                id="semester"
                value={formData.semester}
                onChange={(e) => setFormData(prev => ({ ...prev, semester: e.target.value }))}
                placeholder="e.g., II Semester"
                disabled={isReadOnly}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                required
                disabled={isReadOnly}
              />
            </div>

            <div>
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                required
                disabled={isReadOnly}
              />
            </div>

            <div>
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
                required
                disabled={isReadOnly}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="Classroom / Lab number"
              disabled={isReadOnly}
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Additional details..."
              disabled={isReadOnly}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {!isReadOnly && (
              <Button type="submit">
                {editingEvent ? 'Update Event' : 'Create Event'}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EventModal;
