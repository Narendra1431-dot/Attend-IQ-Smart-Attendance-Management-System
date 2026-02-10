import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockSessions, mockAttendanceRecords } from '@/data/mockData';
import { useAuth } from '@/contexts/MockAuthContext';

export const RecentSessions = () => {
  const { user } = useAuth();

  // Filter sessions based on user role
  const getFilteredSessions = () => {
    if (user?.role === 'admin') {
      return mockSessions;
    } else if (user?.role === 'faculty') {
      return mockSessions.filter(s => s.facultyId === user.id);
    } else if (user?.role === 'student') {
      return mockSessions.filter(s =>
        mockAttendanceRecords.some(ar => ar.sessionId === s.id && ar.studentId === user.id)
      );
    }
    return mockSessions;
  };

  const sessions = getFilteredSessions();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <Card variant="elevated" className="h-full">
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {sessions.slice(0, 4).map((session, index) => {
            const attendanceCount = mockAttendanceRecords.filter(ar => ar.sessionId === session.id).length;
            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{session.name}</h4>
                    <Badge variant={session.isActive ? 'active' : 'inactive'}>
                      {session.isActive ? 'Active' : 'Ended'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {format(new Date(session.startTime), 'MMM d, h:mm a')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {attendanceCount} students
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-muted-foreground">{session.subject}</p>
                  <p className="text-xs text-muted-foreground">{session.department}</p>
                </div>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>
    </motion.div>
  );
};
