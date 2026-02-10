import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Search, Filter, Download, Clock, Users, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAttendance } from '@/contexts/MockAttendanceContext';
import { useAuth } from '@/contexts/MockAuthContext';
import { mockFacultyAttendanceRecords, mockUsers } from '@/data/mockData';

const AttendancePage = () => {
  const { attendanceRecords, sessions, getAttendanceBySession } = useAttendance();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSession, setSelectedSession] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Faculty attendance state
  const [facultySearchQuery, setFacultySearchQuery] = useState('');
  const [facultyDepartmentFilter, setFacultyDepartmentFilter] = useState<string>('all');
  const [facultyStatusFilter, setFacultyStatusFilter] = useState<string>('all');

  const isStudent = user?.role === 'student';
  const isAdmin = user?.role === 'admin';
  const isFaculty = user?.role === 'faculty';

  // Get active tab from URL or default
  const activeTab = searchParams.get('type') || 'student';

  const handleTabChange = (value: string) => {
    setSearchParams({ type: value });
  };

  // Filter records based on user role
  const filteredRecords = attendanceRecords.filter(record => {
    // For students, show only their records
    if (isStudent && record.studentId !== user?.id) return false;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesStudent = record.studentName.toLowerCase().includes(query) ||
        record.rollNumber.toLowerCase().includes(query);
      if (!matchesStudent) return false;
    }

    // Session filter
    if (selectedSession !== 'all' && record.sessionId !== selectedSession) return false;

    // Status filter
    if (statusFilter !== 'all' && record.status !== statusFilter) return false;

    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge variant="present"><CheckCircle2 className="mr-1 h-3 w-3" />Present</Badge>;
      case 'absent':
        return <Badge variant="absent"><XCircle className="mr-1 h-3 w-3" />Absent</Badge>;
      case 'late':
        return <Badge variant="late"><AlertCircle className="mr-1 h-3 w-3" />Late</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSessionName = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    return session?.name || 'Unknown Session';
  };

  // Calculate stats
  const presentCount = filteredRecords.filter(r => r.status === 'present').length;
  const lateCount = filteredRecords.filter(r => r.status === 'late').length;
  const totalCount = filteredRecords.length;
  const attendanceRate = totalCount > 0 ? Math.round(((presentCount + lateCount) / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <motion.h1
              className="font-display text-4xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ backgroundSize: "200% 200%" }}
            >
              ✅ Attendance Dashboard 📊
            </motion.h1>
            <p className="mt-2 text-gray-700 font-medium">
              {isStudent ? '📚 View your attendance history' : '👥 View and manage attendance records'}
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Button variant="gradient" className="flex items-center gap-2 shadow-lg">
              <Download className="mr-2 h-4 w-4" />
              📄 Export Report
            </Button>
          </motion.div>
        </motion.div>

      {/* Tabs for Admin/Faculty */}
      {(isAdmin || isFaculty) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Student Attendance
              </TabsTrigger>
              {(isAdmin || isFaculty) && (
                <TabsTrigger value="faculty" className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Faculty Attendance
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="student" className="space-y-6">
              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  { label: 'Present', value: presentCount.toString(), icon: '✅', color: 'text-green-500', bg: 'from-green-50 to-green-100', border: 'border-green-200', text: 'text-green-800' },
                  { label: 'Late', value: lateCount.toString(), icon: '⏰', color: 'text-yellow-500', bg: 'from-yellow-50 to-yellow-100', border: 'border-yellow-200', text: 'text-yellow-800' },
                  { label: 'Attendance Rate', value: `${attendanceRate}%`, icon: '📊', color: 'text-blue-500', bg: 'from-blue-50 to-blue-100', border: 'border-blue-200', text: 'text-blue-800' },
                  { label: 'Total Records', value: totalCount.toString(), icon: '📋', color: 'text-purple-500', bg: 'from-purple-50 to-purple-100', border: 'border-purple-200', text: 'text-purple-800' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className={`p-4 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br ${stat.bg} ${stat.border}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-sm ${stat.text}`}>{stat.label} 📈</p>
                          <motion.p
                            key={stat.value}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`mt-1 text-2xl font-bold ${stat.text}`}
                          >
                            {stat.value}
                          </motion.p>
                        </div>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                          animate={{
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.05, 1, 1.05, 1]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatDelay: index * 0.5
                          }}
                        >
                          <span className={`text-4xl ${stat.color}`}>{stat.icon}</span>
                        </motion.div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Student Attendance Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card variant="elevated">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Session</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Date & Time</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Status</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Method</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRecords.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} className="h-32 text-center">
                              <p className="text-muted-foreground">No attendance records found</p>
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredRecords.map((record, index) => (
                            <motion.tr
                              key={record.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.05 }}
                              whileHover={{ scale: 1.01, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                              className="hover:bg-blue-50/50 transition-colors duration-200"
                            >
                              <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">
                                📚 {getSessionName(record.sessionId)}
                              </TableCell>
                              <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                <div className="flex items-center gap-1 text-muted-foreground">
                                  <Clock className="h-3.5 w-3.5 text-blue-500" />
                                  {format(new Date(record.markedAt), 'MMM d, yyyy h:mm a')}
                                </div>
                              </TableCell>
                              <TableCell>
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  {getStatusBadge(record.status)}
                                </motion.div>
                              </TableCell>
                              <TableCell>
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <Badge variant="secondary" className="capitalize bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-200">
                                    🔐 {record.verificationMethod}
                                  </Badge>
                                </motion.div>
                              </TableCell>
                            </motion.tr>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="faculty" className="space-y-6">
              {/* Faculty Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  { label: 'Active Sessions', value: mockFacultyAttendanceRecords.filter(f => f.status === 'active').length.toString(), icon: '🟢', color: 'text-green-500' },
                  { label: 'Completed', value: mockFacultyAttendanceRecords.filter(f => f.status === 'completed').length.toString(), icon: '✅', color: 'text-blue-500' },
                  { label: 'Total Hours', value: mockFacultyAttendanceRecords.reduce((acc, f) => acc + f.totalHours, 0).toString() + 'h', icon: '⏱️', color: 'text-purple-500' },
                  { label: 'Avg Session', value: (mockFacultyAttendanceRecords.length > 0 ? Math.round((mockFacultyAttendanceRecords.reduce((acc, f) => acc + f.totalHours, 0) / mockFacultyAttendanceRecords.length) * 10) / 10 : 0).toString() + 'h', icon: '📊', color: 'text-orange-500' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="p-4 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <motion.p
                            key={stat.value}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-1 text-2xl font-bold"
                          >
                            {stat.value}
                          </motion.p>
                        </div>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className={`text-4xl ${stat.color}`}>{stat.icon}</span>
                        </motion.div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Faculty Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card variant="elevated">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5" />
                      Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Search by faculty name or department..."
                          className="pl-10"
                          value={facultySearchQuery}
                          onChange={(e) => setFacultySearchQuery(e.target.value)}
                        />
                      </div>
                      <Select value={facultyDepartmentFilter} onValueChange={setFacultyDepartmentFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Filter by department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Departments</SelectItem>
                          {Array.from(new Set(mockFacultyAttendanceRecords.map(r => r.department))).map(dept => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={facultyStatusFilter} onValueChange={setFacultyStatusFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Faculty Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <Card variant="elevated">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Faculty ID</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Faculty Name</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Department</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Session ID</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Login Time</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Logout Time</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Total Hours</TableHead>
                          <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(() => {
                          const filteredFacultyRecords = mockFacultyAttendanceRecords.filter(record => {
                            // Search filter
                            if (facultySearchQuery) {
                              const query = facultySearchQuery.toLowerCase();
                              const matchesFaculty = record.facultyName.toLowerCase().includes(query) ||
                                record.department.toLowerCase().includes(query);
                              if (!matchesFaculty) return false;
                            }

                            // Department filter
                            if (facultyDepartmentFilter !== 'all' && record.department !== facultyDepartmentFilter) return false;

                            // Status filter
                            if (facultyStatusFilter !== 'all' && record.status !== facultyStatusFilter) return false;

                            return true;
                          });

                          return filteredFacultyRecords.length === 0 ? (
                            <TableRow>
                              <TableCell colSpan={8} className="h-32 text-center">
                                <p className="text-muted-foreground">No faculty attendance records found</p>
                              </TableCell>
                            </TableRow>
                          ) : (
                            filteredFacultyRecords.map((record) => {
                              const facultyUser = mockUsers.find(user => user.id === record.facultyId);
                              const facultyId = facultyUser?.facultyId || 'N/A';

                              return (
                                <TableRow key={record.id}>
                                  <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{facultyId}</TableCell>
                                  <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{record.facultyName}</TableCell>
                                  <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{record.department}</TableCell>
                                  <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{record.sessionId}</TableCell>
                                  <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                      <Clock className="h-3.5 w-3.5" />
                                      {format(new Date(record.loginTime), 'MMM d, yyyy h:mm a')}
                                    </div>
                                  </TableCell>
                                  <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    {record.logoutTime ? (
                                      <div className="flex items-center gap-1 text-muted-foreground">
                                        <Clock className="h-3.5 w-3.5" />
                                        {format(new Date(record.logoutTime), 'MMM d, yyyy h:mm a')}
                                      </div>
                                    ) : (
                                      <span className="text-muted-foreground">-</span>
                                    )}
                                  </TableCell>
                                  <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{record.totalHours}h</TableCell>
                                  <TableCell>
                                    {record.status === 'active' ? (
                                      <Badge variant="active"><CheckCircle2 className="mr-1 h-3 w-3" />Active</Badge>
                                    ) : (
                                      <Badge variant="inactive"><XCircle className="mr-1 h-3 w-3" />Completed</Badge>
                                    )}
                                  </TableCell>
                                </TableRow>
                              );
                            })
                          );
                        })()}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
      >
        <Card variant="elevated" className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-2 border-indigo-200 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-indigo-800 font-bold">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔍
              </motion.div>
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Smart Filters 🎯
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {!isStudent && (
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-500" />
                  <Input
                    placeholder="🔎 Search by name or roll number..."
                    className="pl-10 border-2 border-indigo-200 focus:border-purple-400 bg-white/80 backdrop-blur-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </motion.div>
              )}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Select value={selectedSession} onValueChange={setSelectedSession}>
                  <SelectTrigger className="border-2 border-indigo-200 focus:border-purple-400 bg-white/80 backdrop-blur-sm">
                    <SelectValue placeholder="📚 Filter by session" />
                  </SelectTrigger>
                  <SelectContent className="bg-gradient-to-b from-indigo-50 to-purple-50">
                    <SelectItem value="all" className="hover:bg-indigo-100">🌟 All Sessions</SelectItem>
                    {sessions.map(session => (
                      <SelectItem key={session.id} value={session.id} className="hover:bg-indigo-100">
                        📖 {session.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="border-2 border-indigo-200 focus:border-purple-400 bg-white/80 backdrop-blur-sm">
                    <SelectValue placeholder="📊 Filter by status" />
                  </SelectTrigger>
                  <SelectContent className="bg-gradient-to-b from-indigo-50 to-purple-50">
                    <SelectItem value="all" className="hover:bg-indigo-100">🎭 All Statuses</SelectItem>
                    <SelectItem value="present" className="hover:bg-green-100 text-green-700">✅ Present</SelectItem>
                    <SelectItem value="late" className="hover:bg-yellow-100 text-yellow-700">⏰ Late</SelectItem>
                    <SelectItem value="absent" className="hover:bg-red-100 text-red-700">❌ Absent</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card variant="elevated">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  {!isStudent && <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Student Name</TableHead>}
                  {!isStudent && <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Roll Number</TableHead>}
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Session</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Date & Time</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Status</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Method</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={isStudent ? 4 : 6} className="h-32 text-center">
                      <p className="text-muted-foreground">No attendance records found</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRecords.map((record) => (
                    <TableRow key={record.id}>
                      {!isStudent && <TableCell className="font-medium">{record.studentName}</TableCell>}
                      {!isStudent && <TableCell>{record.rollNumber}</TableCell>}
                      <TableCell>{getSessionName(record.sessionId)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {format(new Date(record.markedAt), 'MMM d, yyyy h:mm a')}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {record.verificationMethod}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
      </div>
    </div>
  );
};

export default AttendancePage;
