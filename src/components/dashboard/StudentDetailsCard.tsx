import { motion } from 'framer-motion';
import { Users, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mockStudentDetails } from '@/data/mockData';

const StudentDetailsCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Student Details</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockStudentDetails.slice(0, 3).map((student) => (
              <div key={student.id} className="p-3 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.rollNumber}</p>
                  </div>
                  <Badge variant={student.attendancePercentage >= 85 ? "default" : "secondary"}>
                    {student.attendancePercentage}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Attendance</span>
                    <span>{student.presentSessions}/{student.totalSessions}</span>
                  </div>
                  <Progress value={student.attendancePercentage} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Last: {student.lastAttendance.toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      {student.attendancePercentage >= 85 ? (
                        <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                      )}
                      {student.attendancePercentage >= 85 ? 'Good' : 'Needs Attention'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-2 border-t">
            <button className="text-sm text-primary hover:underline">View all students</button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StudentDetailsCard;
