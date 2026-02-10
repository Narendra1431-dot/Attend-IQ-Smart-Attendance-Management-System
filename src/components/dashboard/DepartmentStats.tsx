import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDepartmentStats } from '@/data/dashboardStatsData';

const COLORS = ['hsl(234, 89%, 54%)', 'hsl(262, 83%, 58%)', 'hsl(142, 76%, 36%)', 'hsl(38, 92%, 50%)'];

export const DepartmentStats = () => {
  const data = getDepartmentStats();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="bg-gradient-to-br from-white to-green-50/50 p-1 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Card variant="elevated" className="h-full bg-gradient-to-br from-white/90 to-green-50/30 backdrop-blur-sm border-white/50">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
            🏢 Department Performance Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            className="h-[250px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  className="text-sm font-semibold fill-gray-700"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  className="text-sm font-semibold fill-gray-700"
                  tickLine={false}
                  axisLine={false}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    backdropFilter: 'blur(10px)',
                  }}
                  formatter={(value: number) => [`${value}% 📊`, 'Attendance Rate']}
                />
                <Bar dataKey="attendance" radius={[0, 6, 6, 0]}>
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
