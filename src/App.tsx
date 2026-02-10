import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/MockAuthContext';
import { Layout } from '@/components/layout/Layout';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import MessagesPage from '@/pages/MessagesPage';
import CalendarPage from '@/pages/CalendarPage';
import ContactsPage from '@/pages/ContactsPage';
import SettingsPage from '@/pages/SettingsPage';
import AttendancePage from '@/pages/AttendancePage';
import FacultyAttendancePage from '@/pages/FacultyAttendancePage';
import RealTimeAnalysisPage from '@/pages/RealTimeAnalysisPage';
import GenerateQRPage from '@/pages/GenerateQRPage';
import ScanPage from '@/pages/ScanPage';
import SessionsPage from '@/pages/SessionsPage';
import ReportsPage from '@/pages/ReportsPage';
import FeeManagementPage from '@/pages/FeeManagementPage';
import FacultyFeeManagementPage from '@/pages/FacultyFeeManagementPage';
import StudentFeeManagementPage from '@/pages/StudentFeeManagementPage';
import AcademicsLibraryPage from '@/pages/AcademicsLibraryPage';
import TimetableGeneratorPage from '@/pages/TimetableGeneratorPage';
import AIAssistantPage from '@/pages/AIAssistantPage';
import NotFound from '@/pages/NotFound';
import { GraduationCap, Tablet } from 'lucide-react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/" />;
};

const DeviceCheck = ({ children }: { children: React.ReactNode }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  if (isMobile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/30 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-glow">
              <Tablet className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">Device Not Supported</h1>
          <p className="text-muted-foreground mb-6">
            This website is optimized for tablets and larger screens. Please use a tablet or desktop device to access AttendIQ.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="h-4 w-4" />
            <span>AttendIQ - Smart Attendance Management</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

function App() {
  return (
    <DeviceCheck>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/generate-qr" element={<ProtectedRoute><GenerateQRPage /></ProtectedRoute>} />
          <Route path="/scan" element={<ProtectedRoute><ScanPage /></ProtectedRoute>} />
          <Route path="/sessions" element={<ProtectedRoute><SessionsPage /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><AttendancePage /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
          <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><CalendarPage /></ProtectedRoute>} />
          <Route path="/contacts" element={<ProtectedRoute><ContactsPage /></ProtectedRoute>} />
          <Route path="/faculty-attendance" element={<ProtectedRoute><FacultyAttendancePage /></ProtectedRoute>} />
          <Route path="/real-time-analysis" element={<ProtectedRoute><RealTimeAnalysisPage /></ProtectedRoute>} />
          <Route path="/fee-management" element={<ProtectedRoute><FeeManagementPage /></ProtectedRoute>} />
          <Route path="/faculty-fee-management" element={<ProtectedRoute><FacultyFeeManagementPage /></ProtectedRoute>} />
          <Route path="/student-fee-management" element={<ProtectedRoute><StudentFeeManagementPage /></ProtectedRoute>} />
          <Route path="/academics-library" element={<ProtectedRoute><AcademicsLibraryPage /></ProtectedRoute>} />
          <Route path="/timetable-generator" element={<ProtectedRoute><TimetableGeneratorPage /></ProtectedRoute>} />
          <Route path="/ai-assistant" element={<ProtectedRoute><AIAssistantPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </DeviceCheck>
  );
}

export default App;
