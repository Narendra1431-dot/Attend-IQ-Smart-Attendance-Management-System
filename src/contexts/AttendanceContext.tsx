import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Session, AttendanceRecord } from '@/types/attendance';
import { useAuth } from './AuthContext';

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

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AttendanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch sessions and attendance on mount and when user changes
  useEffect(() => {
    if (user) {
      fetchSessions();
      fetchAttendance();
    }
  }, [user, fetchSessions, fetchAttendance]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  };

  const fetchSessions = useCallback(async () => {
    if (!user) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/sessions`, {
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        const data = await response.json();
        setSessions(data);
      }
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    }
  }, [user]);

  const fetchAttendance = useCallback(async () => {
    if (!user) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/attendance`, {
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        const data = await response.json();
        setAttendanceRecords(data);
      }
    } catch (error) {
      console.error('Failed to fetch attendance:', error);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchSessions();
      fetchAttendance();
    }
  }, [user, fetchSessions, fetchAttendance]);

  const createSession = useCallback(async (sessionData: Omit<Session, 'id' | 'qrCode'>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/sessions`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(sessionData),
      });

      if (response.ok) {
        const newSession = await response.json();
        setSessions(prev => [...prev, newSession]);
        return newSession;
      }
      return null;
    } catch (error) {
      console.error('Failed to create session:', error);
      return null;
    }
  }, []);

  const endSession = useCallback(async (sessionId: string) => {
    // In database-driven system, sessions are managed via API
    // This would typically update the session status in the database
    await fetchSessions(); // Refresh sessions
  }, [fetchSessions]);

  const getAttendanceBySession = useCallback((sessionId: string) => {
    return attendanceRecords.filter(record => record.sessionId === sessionId);
  }, [attendanceRecords]);

  const getSessionById = useCallback((sessionId: string) => {
    return sessions.find(session => session.id === sessionId);
  }, [sessions]);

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
    try {
      const response = await fetch(`${API_BASE_URL}/api/attendance`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(recordData),
      });

      if (response.ok) {
        const newRecord = await response.json();
        setAttendanceRecords(prev => [...prev, newRecord]);
        return newRecord;
      } else if (response.status === 400) {
        // Attendance already marked
        return null;
      }
      return null;
    } catch (error) {
      console.error('Failed to mark attendance:', error);
      return null;
    }
  }, []);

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
    throw new Error('useAttendance must be used within AttendanceProvider');
  }
  return context;
};
