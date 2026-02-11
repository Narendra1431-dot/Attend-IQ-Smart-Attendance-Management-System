import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  QrCode,
  ScanLine,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  GraduationCap,
  MessageSquare,
  Calendar,
  Phone,
  UserCheck,
  TrendingUp,
  AlertCircle,
  DollarSign,
  BookOpen,
  Bot,
  X,
} from 'lucide-react';
import { useAuth } from '@/contexts/MockAuthContext';
import { cn } from '@/lib/utils';
import { mockStudentDetails, mockFacultyAttendanceRecords } from '@/data/mockData';
import { dashboardStatsData } from '@/data/dashboardStatsData';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const getNavEmoji = (label: string) => {
  const emojiMap: { [key: string]: string } = {
    'Dashboard': '📊',
    'Generate QR': '📱',
    'Scan QR': '📱',
    'Sessions': '📅',
    'Attendance': '👥',
    'Fee Management': '💰',
    'Academics & Library': '📚',
    'Reports': '📈',
    'Messages': '💬',
    'Calendar': '📆',
    'Contacts': '📞',
    'AI Assistant': '🤖',
    'Settings': '⚙️'
  };
  return emojiMap[label] || '📄';
};

const getNavColor = (label: string) => {
  return 'text-white';
};

const getNavBgColor = (label: string) => {
  const bgMap: { [key: string]: string } = {
    'Dashboard': 'bg-blue-500',
    'Generate QR': 'bg-red-500',
    'Scan QR': 'bg-red-500',
    'Sessions': 'bg-purple-500',
    'Attendance': 'bg-green-500',
    'Fee Management': 'bg-yellow-500',
    'Academics & Library': 'bg-cyan-500',
    'Reports': 'bg-orange-500',
    'Messages': 'bg-pink-500',
    'Calendar': 'bg-indigo-500',
    'Contacts': 'bg-teal-500',
    'AI Assistant': 'bg-violet-500',
    'Settings': 'bg-gray-500'
  };
  return bgMap[label] || 'bg-gray-500';
};

const getNavBadgeColor = (label: string) => {
  const badgeMap: { [key: string]: string } = {
    'Dashboard': 'bg-blue-500 text-white',
    'Generate QR': 'bg-red-500 text-white',
    'Scan QR': 'bg-red-500 text-white',
    'Sessions': 'bg-purple-500 text-white',
    'Attendance': 'bg-green-500 text-white',
    'Fee Management': 'bg-yellow-500 text-white',
    'Academics & Library': 'bg-cyan-500 text-white',
    'Reports': 'bg-orange-500 text-white',
    'Messages': 'bg-pink-500 text-white',
    'Calendar': 'bg-indigo-500 text-white',
    'Contacts': 'bg-teal-500 text-white',
    'AI Assistant': 'bg-violet-500 text-white',
    'Settings': 'bg-gray-500 text-white'
  };
  return badgeMap[label] || 'bg-gray-500 text-white';
};

const getNavItemBgColor = (label: string) => {
  const itemBgMap: { [key: string]: string } = {
    'Dashboard': 'bg-blue-50',
    'Generate QR': 'bg-red-50',
    'Scan QR': 'bg-red-50',
    'Sessions': 'bg-purple-50',
    'Attendance': 'bg-green-50',
    'Fee Management': 'bg-yellow-50',
    'Academics & Library': 'bg-cyan-50',
    'Reports': 'bg-orange-50',
    'Messages': 'bg-pink-50',
    'Calendar': 'bg-indigo-50',
    'Contacts': 'bg-teal-50',
    'AI Assistant': 'bg-violet-50',
    'Settings': 'bg-gray-50'
  };
  return itemBgMap[label] || 'bg-gray-50';
};

const getSectionBgColor = (section: string) => {
  const sectionBgMap: { [key: string]: string } = {
    'Faculty Attendance': 'bg-amber-50',
    'Students': 'bg-emerald-50'
  };
  return sectionBgMap[section] || 'bg-gray-50';
};

const getSectionIconColor = (section: string) => {
  const sectionIconMap: { [key: string]: string } = {
    'Faculty Attendance': 'text-amber-600',
    'Students': 'text-emerald-600'
  };
  return sectionIconMap[section] || 'text-gray-600';
};

const getSectionBadgeColor = (section: string) => {
  const sectionBadgeMap: { [key: string]: string } = {
    'Faculty Attendance': 'bg-amber-500 text-white',
    'Students': 'bg-emerald-500 text-white'
  };
  return sectionBadgeMap[section] || 'bg-gray-500 text-white';
};

const getNavData = (label: string) => {
  const dataMap: { [key: string]: string | number } = {
    'Dashboard': '156',
    'Generate QR': '1',
    'Sessions': '48',
    'Attendance': '87.5%',
    'Fee Management': '₹156000',
    'Academics & Library': '12',
    'Reports': '5',
    'Messages': '3',
    'Calendar': '48',
    'Contacts': '156',
    'AI Assistant': 'AI',
    'Settings': ''
  };
  return dataMap[label] || '';
};

const getNavItems = (userRole: string) => [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', roles: ['admin', 'faculty', 'student'] },
  { icon: QrCode, label: 'Generate QR', href: '/generate-qr', roles: ['admin', 'faculty'] },
  { icon: ScanLine, label: 'Scan QR', href: '/scan', roles: ['student'] },
  { icon: CalendarDays, label: 'Sessions', href: '/sessions', roles: ['admin', 'faculty'] },
  { icon: Users, label: 'Attendance', href: '/attendance', roles: ['admin', 'faculty', 'student'] },
  {
    icon: DollarSign,
    label: 'Fee Management',
    href: userRole === 'admin' ? '/fee-management' : userRole === 'faculty' ? '/faculty-fee-management' : '/student-fee-management',
    roles: ['admin', 'faculty', 'student']
  },
  { icon: BookOpen, label: 'Academics & Library', href: '/academics-library', roles: ['admin', 'faculty', 'student'] },
  { icon: BarChart3, label: 'Reports', href: '/reports', roles: ['admin', 'faculty'] },
  { icon: MessageSquare, label: 'Messages', href: '/messages', roles: ['admin', 'faculty'] },
  { icon: Calendar, label: 'Calendar', href: '/calendar', roles: ['admin', 'faculty', 'student'] },
  { icon: Phone, label: 'Contacts', href: '/contacts', roles: ['admin', 'faculty'] },
  { icon: Bot, label: 'AI Assistant', href: '/ai-assistant', roles: ['admin', 'faculty', 'student'] },
  { icon: Settings, label: 'Settings', href: '/settings', roles: ['admin', 'faculty', 'student'] },
];

export const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const filteredNavItems = getNavItems(user?.role || '').filter(item =>
    user && item.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <aside className={cn(
        'fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        'md:translate-x-0 md:z-40'
      )}>
        <div className="flex h-full flex-col">
          {/* Header with close button */}
          <div className="flex h-16 items-center justify-between gap-3 border-b border-sidebar-border px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary shadow-glow">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-sidebar-primary-foreground">AttendIQ</h1>
                <p className="text-xs text-sidebar-foreground/60">Smart Attendance</p>
              </div>
            </div>
            {/* Close button for mobile */}
            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden flex items-center justify-center p-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors"
                title="Close Menu"
              >
                <X className="h-5 w-5 text-sidebar-foreground" />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {filteredNavItems.map((item, index) => {
              const isActive = location.pathname === item.href;
              const emoji = getNavEmoji(item.label);
              const color = getNavColor(item.label);
              const bgColor = getNavBgColor(item.label);
              const badgeColor = getNavBadgeColor(item.label);
              const itemBgColor = getNavItemBgColor(item.label);
              const data = getNavData(item.label);
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <Link to={item.href} onClick={onClose}>
                    <motion.div
                      whileHover={{ x: 6, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-lg'
                          : `${itemBgColor} text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground hover:shadow-md`
                      )}
                    >
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-lg ${bgColor} ${color}`}>{emoji}</span>
                      <span className="flex-1">{item.label}</span>
                      {data && (
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${badgeColor}`}>
                          {data}
                        </span>
                      )}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="ml-auto h-2 w-2 rounded-full bg-sidebar-primary"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        />
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Faculty Attendance Section for Admin */}
          {user?.role === 'admin' && (
            <div className="border-t border-sidebar-border p-3">
              <Link to="/faculty-attendance" onClick={onClose}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'rounded-lg p-3 transition-colors cursor-pointer',
                    location.pathname === '/faculty-attendance'
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : `${getSectionBgColor('Faculty Attendance')} hover:bg-sidebar-accent/30 text-sidebar-foreground`
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <GraduationCap className={`h-4 w-4 ${getSectionIconColor('Faculty Attendance')}`} />
                      <span className="text-sm font-medium">Faculty Attendance</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getSectionBadgeColor('Faculty Attendance')}`}>
                      {mockFacultyAttendanceRecords.length}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Active Sessions</span>
                      <span className="font-medium">
                        {mockFacultyAttendanceRecords.filter(f => f.status === 'active').length}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Total Hours</span>
                      <span className="font-medium">
                        {mockFacultyAttendanceRecords.reduce((acc, f) => acc + f.totalHours, 0)}h
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Avg Session</span>
                      <span className="font-medium">
                        {mockFacultyAttendanceRecords.length > 0 ? Math.round(mockFacultyAttendanceRecords.reduce((acc, f) => acc + f.totalHours, 0) / mockFacultyAttendanceRecords.length * 10) / 10 : 0}h
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          )}

          {/* Students Overview Section */}
          {(user?.role === 'admin' || user?.role === 'faculty') && (
            <div className="border-t border-sidebar-border p-3">
              <Link to="/contacts" onClick={onClose}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'rounded-lg p-3 transition-colors cursor-pointer',
                    location.pathname === '/contacts'
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : `${getSectionBgColor('Students')} hover:bg-sidebar-accent/30 text-sidebar-foreground`
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <UserCheck className={`h-4 w-4 ${getSectionIconColor('Students')}`} />
                      <span className="text-sm font-medium">Students</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getSectionBadgeColor('Students')}`}>
                      {mockStudentDetails.length}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Avg Attendance</span>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-green-500" />
                        <span className="font-medium">
                          {Math.round(mockStudentDetails.reduce((acc, student) => acc + student.attendancePercentage, 0) / mockStudentDetails.length)}%
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Active</span>
                      <span className="font-medium">
                        {mockStudentDetails.filter(s => s.status === 'active').length}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-foreground/70">Need Attention</span>
                      <div className="flex items-center gap-1">
                        <AlertCircle className="h-3 w-3 text-orange-500" />
                        <span className="font-medium">
                          {mockStudentDetails.filter(s => s.attendancePercentage < 75).length}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          )}

          {/* User Section */}
          <div className="border-t border-sidebar-border p-4">
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-sidebar-accent/30 px-3 py-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
                {user?.name.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-sidebar-primary-foreground">{user?.name}</p>
                <p className="truncate text-xs capitalize text-sidebar-foreground/60">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
