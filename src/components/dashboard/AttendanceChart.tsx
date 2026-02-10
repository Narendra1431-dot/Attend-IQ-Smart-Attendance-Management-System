import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getWeeklyAttendanceData } from '@/data/dashboardStatsData';

export const AttendanceChart = () => {
  const data = getWeeklyAttendanceData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-gradient-to-br from-white to-indigo-50/50 p-1 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Card variant="elevated" className="h-full bg-gradient-to-br from-white/90 to-indigo-50/30 backdrop-blur-sm border-white/50">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
            📊 Weekly Attendance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            className="h-[300px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 89%, 54%)" stopOpacity={0.4} />
                    <stop offset="50%" stopColor="hsl(234, 89%, 54%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(234, 89%, 54%)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                <XAxis
                  dataKey="day"
                  className="text-sm font-semibold fill-gray-700"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  className="text-sm font-semibold fill-gray-700"
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    backdropFilter: 'blur(10px)',
                  }}
                  formatter={(value: number) => [`${value}% 📈`, 'Attendance']}
                />
                <Area
                  type="monotone"
                  dataKey="attendance"
                  stroke="hsl(234, 89%, 54%)"
                  strokeWidth={4}
                  fill="url(#attendanceGradient)"
                  dot={{ fill: 'hsl(234, 89%, 54%)', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: 'hsl(234, 89%, 54%)', strokeWidth: 2, fill: '#fff' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
