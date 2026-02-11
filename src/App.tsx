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

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/" />;
};

function App() {
  return (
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
  );
}

export default App;
