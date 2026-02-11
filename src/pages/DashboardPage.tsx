import { useAuth } from '@/contexts/MockAuthContext';
import { useFee } from '@/contexts/MockFeeContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Activity, TrendingUp, CalendarDays, QrCode, DollarSign, Calendar, Phone, Zap, MessageSquare } from 'lucide-react';
import { dashboardStatsData } from '@/data/dashboardStatsData';
import { mockSessions, mockUsers, mockFeeSummary } from '@/data/mockData';
import { calendarEventsData } from '@/data/calendarEventsData';
import DynamicCalendar from '@/components/dashboard/DynamicCalendar';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            📊 Dashboard {dashboardStatsData.totalStudents}
          </h1>
          <p className="text-lg bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent font-medium">
            Welcome back, <span className="font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{user?.name}</span>! 🎯
          </p>
          <p className="text-sm bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent">Here's your AttendIQ overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">👥 Total Students {dashboardStatsData.totalStudents}</p>
                  <p className="text-3xl font-bold mt-2">{dashboardStatsData.totalStudents}</p>
                  <p className="text-blue-200 text-xs mt-1">Enrolled this semester</p>
                </div>
                <div className="text-6xl opacity-20">👨‍🎓</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">📊 Active Sessions {dashboardStatsData.activeSessions}</p>
                  <p className="text-3xl font-bold mt-2">{dashboardStatsData.activeSessions}</p>
                  <p className="text-green-200 text-xs mt-1">Currently running</p>
                </div>
                <div className="text-6xl opacity-20">⚡</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">📈 Avg. Attendance {dashboardStatsData.averageAttendance}%</p>
                  <p className="text-3xl font-bold mt-2">{dashboardStatsData.averageAttendance}%</p>
                  <p className="text-orange-200 text-xs mt-1">Overall performance</p>
                </div>
                <div className="text-6xl opacity-20">🎯</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">📅 Total Sessions {dashboardStatsData.totalSessions}</p>
                  <p className="text-3xl font-bold mt-2">{dashboardStatsData.totalSessions}</p>
                  <p className="text-purple-200 text-xs mt-1">This semester</p>
                </div>
                <div className="text-6xl opacity-20">📚</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feature Cards */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
            🚀 Quick Features
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:border-red-300" onClick={() => navigate('/scan')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-red-700">📱 Scan QR</p>
                    <p className="text-2xl font-bold text-red-800 mt-2">Scan</p>
                    <p className="text-xs text-red-600 mt-1">🔴 Mark Attendance</p>
                  </div>
                  <div className="text-5xl">📱</div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:border-yellow-300" onClick={() => navigate('/student-fee-management')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-yellow-700">💰 Fee Management ₹{mockFeeSummary.totalCollected}</p>
                    <p className="text-2xl font-bold text-yellow-800 mt-2">₹{mockFeeSummary.totalCollected}</p>
                    <p className="text-xs text-yellow-600 mt-1">💎 Total Collected</p>
                  </div>
                  <div className="text-5xl">💰</div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200 hover:border-cyan-300" onClick={() => navigate('/calendar')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-cyan-700">📆 Calendar {calendarEventsData.length}</p>
                    <p className="text-2xl font-bold text-cyan-800 mt-2">{calendarEventsData.length}</p>
                    <p className="text-xs text-cyan-600 mt-1">📅 Total Events</p>
                  </div>
                  <div className="text-5xl">📆</div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200 hover:border-pink-300" onClick={() => navigate('/contacts')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-pink-700">📞 Contacts {mockUsers.length}</p>
                    <p className="text-2xl font-bold text-pink-800 mt-2">{mockUsers.length}</p>
                    <p className="text-xs text-pink-600 mt-1">👥 Total Users</p>
                  </div>
                  <div className="text-5xl">📞</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            ⚡ Quick Actions
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200 hover:border-indigo-300" onClick={() => navigate('/ai-assistant')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-indigo-700">🤖 AI Assistant</p>
                    <p className="text-2xl font-bold text-indigo-800 mt-2">Ask Me</p>
                    <p className="text-xs text-indigo-600 mt-1">💬 Get instant help</p>
                  </div>
                  <div className="text-5xl">🤖</div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 hover:border-amber-300" onClick={() => navigate('/attendance')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-amber-700">📊 Check Attendance</p>
                    <p className="text-2xl font-bold text-amber-800 mt-2">View Now</p>
                    <p className="text-xs text-amber-600 mt-1">👀 Student records</p>
                  </div>
                  <div className="text-5xl">📊</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent">
            🎉 Welcome to AttendIQ - Making attendance management effortless!
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
