import { useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Plus, Clock, Users, Calendar, MoreHorizontal, StopCircle, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAttendance } from '@/contexts/MockAttendanceContext';
import { useNavigate } from 'react-router-dom';

const SessionsPage = () => {
  const { sessions, getAttendanceBySession, endSession } = useAttendance();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'active' | 'ended'>('all');

  const filteredSessions = sessions.filter(session => {
    if (filter === 'active') return session.isActive;
    if (filter === 'ended') return !session.isActive;
    return true;
  });

  const activeSessions = sessions.filter(s => s.isActive).length;
  const totalAttendance = sessions.reduce((acc, s) => acc + getAttendanceBySession(s.id).length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">📚 Sessions</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your attendance sessions ✨
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button variant="gradient" onClick={() => navigate('/generate-qr')}>
            <Plus className="mr-2 h-4 w-4" />
            New Session
          </Button>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          { label: 'Total Sessions', value: sessions.length.toString(), icon: '📅', color: 'text-purple-600' },
          { label: 'Active Now', value: activeSessions.toString(), icon: '🟢', color: 'text-purple-600' },
          { label: 'Total Attendees', value: totalAttendance.toString(), icon: '👥', color: 'text-purple-600' },
          { label: 'Avg Duration', value: sessions.length > 0 ? Math.round(sessions.reduce((acc, s) => acc + (new Date(s.endTime).getTime() - new Date(s.startTime).getTime()) / 60000, 0) / sessions.length) + 'min' : '0min', icon: '⏱️', color: 'text-purple-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-700">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 text-2xl font-bold text-purple-800"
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

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex gap-2"
      >
        {(['all', 'active', 'ended'] as const).map(f => (
          <motion.div
            key={f}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f === 'all' && '📋'} {f === 'active' && '🔴'} {f === 'ended' && '✅'} {f} {f === 'active' && activeSessions > 0 && (
                <Badge variant="success" className="ml-2">{activeSessions}</Badge>
              )}
            </Button>
          </motion.div>
        ))}
      </motion.div>

      {/* Sessions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">📊 Session History</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Session Name</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Subject</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Date</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Duration</TableHead>
                  <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-semibold">Total Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSessions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center">
                      <p className="text-muted-foreground">📭 No sessions found</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSessions.map((session) => {
                    const attendees = getAttendanceBySession(session.id).length;
                    const duration = Math.round(
                      (new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 60000
                    );

                    return (
                      <TableRow key={session.id}>
                        <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{session.name}</TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{session.subject}</TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {format(new Date(session.startTime), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{duration} min</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{attendees}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default SessionsPage;
