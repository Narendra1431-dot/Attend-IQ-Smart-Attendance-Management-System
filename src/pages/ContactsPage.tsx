import { motion } from 'framer-motion';
import { Phone, Mail, Search, User, Calendar, MapPin, GraduationCap, TrendingUp, MessageSquare, Star, ThumbsUp, ThumbsDown, Users, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { mockStudentDetails, mockUsers } from '@/data/mockData';
import { useFee } from '@/contexts/MockFeeContext';
import { AlertTriangle } from 'lucide-react';

const ContactsPage = () => {
  const { getStudentFee } = useFee();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('students');

  const facultyContacts = mockUsers.filter(user => user.role === 'faculty').map(faculty => ({
    id: faculty.id,
    name: faculty.name,
    email: faculty.email,
    department: faculty.department || 'Computer Science',
    facultyId: faculty.facultyId || 'N/A',
    phone: '+91-9876543210', // Mock phone number
    status: 'active' as const,
    lastContact: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last week
    subjects: ['Data Structures', 'Algorithms', 'Web Development'][Math.floor(Math.random() * 3)],
    experience: Math.floor(Math.random() * 15) + 5, // 5-20 years
    rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0-5.0
  }));

  // Contact stats
  const totalStudents = mockStudentDetails.length;
  const activeStudents = mockStudentDetails.filter(s => s.status === 'active').length;
  const totalFaculty = facultyContacts.length;
  const pendingFees = mockStudentDetails.filter(s => {
    const feeData = getStudentFee(s.id);
    return feeData && feeData.pendingBalance > 0;
  }).length;
  const excellentAttendance = mockStudentDetails.filter(s => s.attendancePercentage >= 85).length;

  const filteredStudentContacts = mockStudentDetails.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFacultyContacts = facultyContacts.filter(faculty =>
    faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faculty.facultyId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-3xl font-bold">Contacts</h1>
        <p className="mt-1 text-muted-foreground">
          Student contact information and details.
        </p>
      </motion.div>

      {/* Contact Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {[
          { label: 'Total Students', value: totalStudents.toString(), icon: '👨‍🎓', color: 'text-teal-600' },
          { label: 'Active Students', value: activeStudents.toString(), icon: '✅', color: 'text-teal-600' },
          { label: 'Total Faculty', value: totalFaculty.toString(), icon: '👨‍🏫', color: 'text-teal-600' },
          { label: 'Pending Fees', value: pendingFees.toString(), icon: '💰', color: 'text-teal-600' },
          { label: 'Excellent Attendance', value: excellentAttendance.toString(), icon: '⭐', color: 'text-teal-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-teal-700">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 text-2xl font-bold text-teal-800"
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-4xl">{stat.icon}</span>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="students" className="flex items-center gap-2">
              <UserCheck className="h-4 w-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="faculty" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Faculty
            </TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or roll number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Student Contacts List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredStudentContacts.map((student, index) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <motion.div
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="text-2xl">👨‍🎓</span>
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg truncate">{student.name}</CardTitle>
                            {(() => {
                              const feeData = getStudentFee(student.id);
                              return feeData && feeData.pendingBalance > 0 ? (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.3 }}
                                >
                                  <Badge variant="destructive" className="text-xs">
                                    <AlertTriangle className="h-3 w-3 mr-1" />
                                    Fee Pending
                                  </Badge>
                                </motion.div>
                              ) : null;
                            })()}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{student.rollNumber}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Contact Information */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="truncate">{student.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{student.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{student.department}</span>
                        </div>
                      </div>

                      {/* Attendance Information */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Attendance</span>
                          <span className="text-sm font-bold">{student.attendancePercentage}%</span>
                        </div>
                        <Progress value={student.attendancePercentage} className="h-2" />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{student.presentSessions}/{student.totalSessions} sessions</span>
                          <div className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {student.attendancePercentage >= 85 ? 'Excellent' : student.attendancePercentage >= 70 ? 'Good' : 'Needs Attention'}
                          </div>
                        </div>
                      </div>

                      {/* Performance Rating */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Performance Rating</span>
                          <div className="flex items-center space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= Math.round(student.attendancePercentage / 20)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center space-x-2">
                          <Badge variant={student.status === 'active' ? "default" : "secondary"}>
                            {student.status}
                          </Badge>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            Last: {student.lastAttendance.toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" className="h-8">
                                <Star className="h-3 w-3 mr-1" />
                                Review
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Student Review - {student.name}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Rating</label>
                                  <div className="flex space-x-1 mt-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className="h-5 w-5 text-yellow-400 cursor-pointer hover:scale-110 transition-transform"
                                      />
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Comments</label>
                                  <Textarea
                                    placeholder="Write your opinion about this student's performance..."
                                    className="mt-1"
                                    rows={3}
                                  />
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline" size="sm">
                                    <ThumbsDown className="h-4 w-4 mr-1" />
                                    Needs Improvement
                                  </Button>
                                  <Button size="sm">
                                    <ThumbsUp className="h-4 w-4 mr-1" />
                                    Good Performance
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm" className="h-8">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredStudentContacts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground">No student contacts found</h3>
                <p className="text-sm text-muted-foreground">Try adjusting your search terms.</p>
              </motion.div>
            )}
          </TabsContent>

          <TabsContent value="faculty" className="space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or faculty ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Faculty Contacts List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFacultyContacts.map((faculty, index) => (
                <motion.div
                  key={faculty.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <motion.div
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-purple-200"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="text-2xl">👨‍🏫</span>
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-lg truncate">{faculty.name}</CardTitle>
                          <p className="text-sm text-muted-foreground truncate">{faculty.facultyId}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Contact Information */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="truncate">{faculty.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{faculty.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{faculty.department}</span>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center space-x-2">
                          <Badge variant={faculty.status === 'active' ? "default" : "secondary"}>
                            {faculty.status}
                          </Badge>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            Last: {faculty.lastContact.toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="h-8">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredFacultyContacts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground">No faculty contacts found</h3>
                <p className="text-sm text-muted-foreground">Try adjusting your search terms.</p>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default ContactsPage;
