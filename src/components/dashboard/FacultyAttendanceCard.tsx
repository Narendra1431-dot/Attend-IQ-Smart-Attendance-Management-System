import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Clock, Users, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockFacultyAttendanceRecords } from '@/data/mockData';

export const FacultyAttendanceCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      <Card variant="elevated" className="h-full">
        <CardHeader>
          <CardTitle>Faculty Attendance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockFacultyAttendanceRecords.slice(0, 4).map((record, index) => (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{record.facultyName}</h4>
                  <Badge variant={record.status === 'active' ? 'active' : 'inactive'}>
                    {record.status === 'active' ? 'Active' : 'Completed'}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {format(new Date(record.loginTime), 'MMM d, h:mm a')}
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" />
                    {record.totalHours}h
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-muted-foreground">{record.department}</p>
                <p className="text-xs text-muted-foreground">Session {record.sessionId}</p>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
};
