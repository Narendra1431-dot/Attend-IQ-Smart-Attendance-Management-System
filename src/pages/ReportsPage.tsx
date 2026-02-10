import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Download, TrendingUp, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getMonthlyTrend, getDepartmentStats, getWeeklyAttendanceData } from '@/data/mockData';

const COLORS = ['hsl(142, 76%, 36%)', 'hsl(0, 84%, 60%)'];

const ReportsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const monthlyData = getMonthlyTrend();
  const departmentData = getDepartmentStats();
  const weeklyData = getWeeklyAttendanceData();

  // Generate different data for different periods
  const getPeriodData = (period: string) => {
    switch (period) {
      case 'week':
        return [
          { day: 'Mon', present: 32, absent: 8, attendance: 80 },
          { day: 'Tue', present: 35, absent: 5, attendance: 87 },
          { day: 'Wed', present: 31, absent: 9, attendance: 78 },
          { day: 'Thu', present: 36, absent: 4, attendance: 90 },
          { day: 'Fri', present: 34, absent: 6, attendance: 85 },
        ];
      case 'month':
        return monthlyData;
      case 'semester':
        return [
          { week: 'Week 1', present: 145, absent: 25, attendance: 85 },
          { week: 'Week 2', present: 152, absent: 18, attendance: 89 },
          { week: 'Week 3', present: 138, absent: 32, attendance: 81 },
          { week: 'Week 4', present: 158, absent: 12, attendance: 93 },
          { week: 'Week 5', present: 142, absent: 28, attendance: 84 },
          { week: 'Week 6', present: 155, absent: 15, attendance: 91 },
        ];
      default:
        return monthlyData;
    }
  };

  const getAttendanceDistribution = (period: string) => {
    switch (period) {
      case 'week':
        return [
          { name: 'Present', value: 85 },
          { name: 'Absent', value: 15 },
        ];
      case 'month':
        return [
          { name: 'Present', value: 87 },
          { name: 'Absent', value: 13 },
        ];
      case 'semester':
        return [
          { name: 'Present', value: 88 },
          { name: 'Absent', value: 12 },
        ];
      default:
        return [
          { name: 'Present', value: 87 },
          { name: 'Absent', value: 13 },
        ];
    }
  };

  const currentData = getPeriodData(selectedPeriod);
  const currentPieData = getAttendanceDistribution(selectedPeriod);

  // Dynamic stats based on period
  const getOverallAttendance = (period: string) => {
    switch (period) {
      case 'week': return { value: '85.2%', trend: '+1.8%' };
      case 'month': return { value: '87.5%', trend: '+2.5%' };
      case 'semester': return { value: '89.1%', trend: '+3.2%' };
      default: return { value: '87.5%', trend: '+2.5%' };
    }
  };

  const getTotalSessions = (period: string) => {
    switch (period) {
      case 'week': return { value: '5', trend: '+1 this week' };
      case 'month': return { value: '48', trend: '+12 this month' };
      case 'semester': return { value: '156', trend: '+28 this semester' };
      default: return { value: '48', trend: '+12 this month' };
    }
  };

  const getActiveStudents = (period: string) => {
    switch (period) {
      case 'week': return { value: '142', trend: '+3 enrolled' };
      case 'month': return { value: '156', trend: '+8 enrolled' };
      case 'semester': return { value: '168', trend: '+12 enrolled' };
      default: return { value: '156', trend: '+8 enrolled' };
    }
  };

  const getAvgPerSession = (period: string) => {
    switch (period) {
      case 'week': return { value: '28', trend: 'students' };
      case 'month': return { value: '34', trend: 'students' };
      case 'semester': return { value: '38', trend: 'students' };
      default: return { value: '34', trend: 'students' };
    }
  };

  const currentAttendance = getOverallAttendance(selectedPeriod);
  const currentSessions = getTotalSessions(selectedPeriod);
  const currentStudents = getActiveStudents(selectedPeriod);
  const currentAvg = getAvgPerSession(selectedPeriod);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 space-y-6 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="mt-1 text-gray-600">
            Comprehensive attendance insights and trends
          </p>
        </div>
        <div className="flex gap-2">
          <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-[400px]">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="week">This Week</TabsTrigger>
              <TabsTrigger value="month">This Month</TabsTrigger>
              <TabsTrigger value="semester">This Semester</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        key={selectedPeriod}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-4"
      >
        {[
          { label: 'Overall Attendance', value: currentAttendance.value, trend: currentAttendance.trend, icon: TrendingUp, color: 'text-orange-600' },
          { label: 'Total Sessions', value: currentSessions.value, trend: currentSessions.trend, icon: Calendar, color: 'text-orange-600' },
          { label: 'Active Students', value: currentStudents.value, trend: currentStudents.trend, icon: BarChart3, color: 'text-orange-600' },
          { label: 'Avg. Per Session', value: currentAvg.value, trend: currentAvg.trend, icon: BarChart3, color: 'text-orange-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 text-2xl font-bold text-orange-800"
                  >
                    {stat.value}
                  </motion.p>
                  <motion.p
                    key={stat.trend}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className={`text-xs ${stat.color}`}
                  >
                    {stat.trend}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <stat.icon className={`h-8 w-8 ${stat.color} opacity-20`} />
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Grid */}
      <motion.div
        className="grid gap-6 lg:grid-cols-2"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {/* Attendance Trend */}
        <motion.div
          key={selectedPeriod}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>
                {selectedPeriod === 'week' ? 'Weekly Attendance Trend' :
                 selectedPeriod === 'month' ? 'Monthly Attendance Trend' :
                 'Semester Attendance Trend'}
              </CardTitle>
              <CardDescription>
                {selectedPeriod === 'week' ? 'Day-by-day attendance breakdown' :
                 selectedPeriod === 'month' ? 'Present vs Absent students per week' :
                 'Present vs Absent students per semester week'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  {selectedPeriod === 'week' ? (
                    <AreaChart data={currentData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="day" className="text-xs fill-muted-foreground" />
                      <YAxis domain={[0, 100]} className="text-xs fill-muted-foreground" tickFormatter={(v) => `${v}%`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.75rem',
                        }}
                        formatter={(value: number) => [`${value}%`, 'Attendance']}
                      />
                      <Area
                        type="monotone"
                        dataKey="attendance"
                        stroke="hsl(234, 89%, 54%)"
                        fill="hsl(234, 89%, 54%)"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  ) : (
                    <BarChart data={currentData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey={selectedPeriod === 'month' ? 'week' : 'week'} className="text-xs fill-muted-foreground" />
                      <YAxis className="text-xs fill-muted-foreground" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.75rem',
                        }}
                      />
                      <Bar dataKey="present" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} name="Present" />
                      <Bar dataKey="absent" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} name="Absent" />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Distribution */}
        <motion.div
          key={selectedPeriod + 'pie'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Attendance Distribution</CardTitle>
              <CardDescription>
                {selectedPeriod === 'week' ? 'This week' :
                 selectedPeriod === 'month' ? 'This month' :
                 'This semester'} attendance breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={currentPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {currentPieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem',
                      }}
                      formatter={(value: number) => [`${value}%`, '']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6">
                {currentPieData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span className="text-sm">{entry.name}: {entry.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Trend */}
        <motion.div
          key={selectedPeriod + 'line'}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>
                {selectedPeriod === 'week' ? 'Daily Performance' :
                 selectedPeriod === 'month' ? 'Weekly Performance' :
                 'Monthly Performance'}
              </CardTitle>
              <CardDescription>
                {selectedPeriod === 'week' ? 'Day-by-day attendance percentage' :
                 selectedPeriod === 'month' ? 'Week-by-week attendance percentage' :
                 'Month-by-month attendance percentage'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis
                      dataKey={selectedPeriod === 'week' ? 'day' : selectedPeriod === 'month' ? 'week' : 'week'}
                      className="text-xs fill-muted-foreground"
                    />
                    <YAxis domain={[0, 100]} className="text-xs fill-muted-foreground" tickFormatter={(v) => `${v}%`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem',
                      }}
                      formatter={(value: number) => [`${value}%`, 'Attendance']}
                    />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="hsl(234, 89%, 54%)"
                      strokeWidth={3}
                      dot={{ fill: 'hsl(234, 89%, 54%)', strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Department Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Department Comparison</CardTitle>
              <CardDescription>Attendance rates across departments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentData.map((dept) => (
                  <div key={dept.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{dept.name}</span>
                      <span className="text-muted-foreground">{dept.attendance}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dept.attendance}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full gradient-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ReportsPage;
