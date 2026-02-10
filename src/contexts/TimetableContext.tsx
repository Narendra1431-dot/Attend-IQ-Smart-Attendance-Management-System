import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Timetable, TimetableSlot } from '@/types/timetable';
import { generateAutomaticTimetable } from '@/data/timetableData';

interface TimetableContextType {
  currentTimetable: Timetable | null;
  generateTimetable: () => void;
  isGenerating: boolean;
  getSlotsForDay: (day: string) => TimetableSlot[];
  getSlotsForFaculty: (facultyCode: string) => TimetableSlot[];
}

const TimetableContext = createContext<TimetableContextType | undefined>(undefined);

export const useTimetable = () => {
  const context = useContext(TimetableContext);
  if (!context) {
    throw new Error('useTimetable must be used within a TimetableProvider');
  }
  return context;
};

interface TimetableProviderProps {
  children: ReactNode;
}

export const TimetableProvider: React.FC<TimetableProviderProps> = ({ children }) => {
  const [currentTimetable, setCurrentTimetable] = useState<Timetable | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Load timetable from localStorage (frontend-only)
    const saved = localStorage.getItem('attendanceapp_current_timetable');
    if (saved) {
      try {
        setCurrentTimetable(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved timetable', e);
      }
    }
  }, []);
  const generateTimetable = async () => {
    setIsGenerating(true);
    try {
      const generated = generateAutomaticTimetable();
      setCurrentTimetable(generated as Timetable);
      try {
        localStorage.setItem('attendanceapp_current_timetable', JSON.stringify(generated));
      } catch (e) {
        console.warn('Could not persist timetable to localStorage', e);
      }
      return generated;
    } catch (error) {
      console.error('Error generating timetable:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  };

  const getSlotsForDay = (day: string): TimetableSlot[] => {
    if (!currentTimetable) return [];
    return currentTimetable.slots.filter(slot => slot.day === day);
  };

  const getSlotsForFaculty = (facultyCode: string): TimetableSlot[] => {
    if (!currentTimetable) return [];
    return currentTimetable.slots.filter(slot => slot.facultyCode === facultyCode);
  };

  return (
    <TimetableContext.Provider
      value={{
        currentTimetable,
        generateTimetable,
        isGenerating,
        getSlotsForDay,
        getSlotsForFaculty,
      }}
    >
      {children}
    </TimetableContext.Provider>
  );
};
