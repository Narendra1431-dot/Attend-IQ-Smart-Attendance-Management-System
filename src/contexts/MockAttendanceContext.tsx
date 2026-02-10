import React, { createContext, useContext, useState, useCallback } from 'react';
import { Session, AttendanceRecord } from '@/types/attendance';
import { mockSessions, mockAttendanceRecords } from '@/data/mockData';
import { useAuth } from './MockAuthContext';

interface AttendanceContextType {
  sessions: Session[];
  attendanceRecords: AttendanceRecord[];
  loading: boolean;
  createSession: (sessionData: Omit<Session, 'id' | 'qrCode'>) => Promise<Session | null>;
  endSession: (sessionId: string) => Promise<void>;
  getAttendanceBySession: (sessionId: string) => AttendanceRecord[];
  markAttendance: (recordData: Omit<AttendanceRecord, 'id' | 'markedAt'>) => Promise<AttendanceRecord | null>;
  getSessionById: (sessionId: string) => Session | undefined;
  fetchSessions: () => Promise<void>;
  fetchAttendance: () => Promise<void>;
  validateLocation: (sessionLocation: { latitude: number; longitude: number }, radius: number) => Promise<{ isValid: boolean; distance?: number; error?: string }>;
}

const AttendanceContext = createContext<AttendanceContextType | undefined>(undefined);

export const MockAttendanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>(mockSessions);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords);
  const [loading, setLoading] = useState(false);

  const createSession = useCallback(async (sessionData: Omit<Session, 'id' | 'qrCode'>) => {
    const newSession: Session = {
      ...sessionData,
      id: `sess${Date.now()}`,
      qrCode: `QR_${Date.now()}_ACTIVE`,
      isActive: true,
      isLocked: false,
      createdAt: new Date(),
    };

    setSessions(prev => [...prev, newSession]);
    return newSession;
  }, []);

  const endSession = useCallback(async (sessionId: string) => {
    setSessions(prev => prev.map(session =>
      session.id === sessionId
        ? { ...session, isActive: false, isLocked: true }
        : session
    ));
  }, []);

  const getAttendanceBySession = useCallback((sessionId: string) => {
    return attendanceRecords.filter(record => record.sessionId === sessionId);
  }, [attendanceRecords]);

  const getSessionById = useCallback((sessionId: string) => {
    return sessions.find(session => session.id === sessionId);
  }, [sessions]);

  const fetchSessions = useCallback(async () => {
    // Mock fetch - data is already loaded
    setLoading(false);
  }, []);

  const fetchAttendance = useCallback(async () => {
    // Mock fetch - data is already loaded
    setLoading(false);
  }, []);

  const validateLocation = useCallback(async (sessionLocation: { latitude: number; longitude: number }, radius: number) => {
    return new Promise<{ isValid: boolean; distance?: number; error?: string }>((resolve) => {
      if (!navigator.geolocation) {
        resolve({ isValid: false, error: 'Geolocation is not supported by this browser.' });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const studentLat = position.coords.latitude;
          const studentLng = position.coords.longitude;
          const sessionLat = sessionLocation.latitude;
          const sessionLng = sessionLocation.longitude;

          // Calculate distance using Haversine formula
          const R = 6371e3; // Earth's radius in meters
          const φ1 = (sessionLat * Math.PI) / 180;
          const φ2 = (studentLat * Math.PI) / 180;
          const Δφ = ((studentLat - sessionLat) * Math.PI) / 180;
          const Δλ = ((studentLng - sessionLng) * Math.PI) / 180;

          const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
                   Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          const distance = R * c;

          const isValid = distance <= radius;
          resolve({ isValid, distance });
        },
        (error) => {
          let errorMessage = 'Location access denied.';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied. Please enable location permissions.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information is unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out.';
              break;
          }
          resolve({ isValid: false, error: errorMessage });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    });
  }, []);

  const markAttendance = useCallback(async (recordData: Omit<AttendanceRecord, 'id' | 'markedAt'>) => {
    // Check if attendance already marked
    const existingRecord = attendanceRecords.find(
      record => record.sessionId === recordData.sessionId && record.studentId === recordData.studentId
    );

    if (existingRecord) {
      return null; // Already marked
    }

    const newRecord: AttendanceRecord = {
      ...recordData,
      id: `ar${Date.now()}`,
      markedAt: new Date(),
    };

    setAttendanceRecords(prev => [...prev, newRecord]);
    return newRecord;
  }, [attendanceRecords]);

  return (
    <AttendanceContext.Provider value={{
      sessions,
      attendanceRecords,
      loading,
      createSession,
      endSession,
      getAttendanceBySession,
      markAttendance,
      getSessionById,
      fetchSessions,
      fetchAttendance,
      validateLocation,
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (!context) {
    throw new Error('useAttendance must be used within MockAttendanceProvider');
  }
  return context;
};
