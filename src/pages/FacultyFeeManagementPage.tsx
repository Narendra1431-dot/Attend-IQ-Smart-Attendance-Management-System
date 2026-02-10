import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, CheckCircle, Clock, User, Search, Filter, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/MockAuthContext';
import { useFee } from '@/contexts/MockFeeContext';
import { FeeStatus } from '@/types/attendance';
import { mockUsers } from '@/data/mockData';

const FacultyFeeManagementPage = () => {
  const { user } = useAuth();
  const { getFacultyMonthlySalaries, studentFees, paymentTransactions, feeSummary, getStudentTransactions, getFilteredStudents, addPayment } = useFee();

  // Student fees state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FeeStatus | 'all'>('all');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const monthlySalaries = useMemo(() => {
    if (!user?.facultyId) return [];
    return getFacultyMonthlySalaries(user.facultyId);
  }, [user?.facultyId, getFacultyMonthlySalaries]);

  const summaryTotals = useMemo(() => {
    const totalSalary = monthlySalaries.reduce((sum, record) => sum + record.monthlySalary, 0);
    const totalPaid = monthlySalaries.reduce((sum, record) => sum + record.amountPaid, 0);
    const totalPending = monthlySalaries.reduce((sum, record) => sum + record.pendingAmount, 0);
    return { totalSalary, totalPaid, totalPending };
  }, [monthlySalaries]);

  const filteredStudents = useMemo(() => {
    return getFilteredStudents(statusFilter === 'all' ? undefined : statusFilter).filter(student => {
      const userData = mockUsers.find(u => u.id === student.studentId);
      return userData?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             userData?.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
             student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [getFilteredStudents, statusFilter, searchTerm]);

  const selectedStudentData = useMemo(() => {
    if (!selectedStudent) return null;
    return studentFees.find(fee => fee.studentId === selectedStudent);
  }, [selectedStudent, studentFees]);

  const selectedStudentTransactions = useMemo(() => {
    if (!selectedStudent) return [];
    return getStudentTransactions(selectedStudent);
  }, [selectedStudent, getStudentTransactions]);



  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500 hover:bg-green-600">Paid</Badge>;
      case 'partially_paid':
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Partially Paid</Badge>;
      case 'pending':
        return <Badge className="bg-orange-500 hover:bg-orange-600">Pending</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  if (monthlySalaries.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No salary data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Faculty Name */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <User className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{user?.name}</h1>
          <p className="text-muted-foreground">Faculty Dashboard - Payments & Student Fees</p>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="salary" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="salary">My Salary</TabsTrigger>
          <TabsTrigger value="students">Student Fees</TabsTrigger>
        </TabsList>

        <TabsContent value="salary" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Salary (Last 6 Months) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Salary (Last 6 Months)</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(summaryTotals.totalSalary)}</div>
                  <p className="text-xs text-muted-foreground">Total salary for last 6 months</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Total Paid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{formatCurrency(summaryTotals.totalPaid)}</div>
                  <p className="text-xs text-muted-foreground">Amount received in last 6 months</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Total Pending */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
                  <Clock className="h-4 w-4 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{formatCurrency(summaryTotals.totalPending)}</div>
                  <p className="text-xs text-muted-foreground">Outstanding balance</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Salary Records Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Monthly Salary Records
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Faculty Name</TableHead>
                      <TableHead>Faculty ID</TableHead>
                      <TableHead>Salary Month</TableHead>
                      <TableHead>Monthly Salary</TableHead>
                      <TableHead>Amount Paid</TableHead>
                      <TableHead>Pending Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {monthlySalaries.map((record, index) => (
                      <TableRow key={index}>
                        <TableCell>{user?.name}</TableCell>
                        <TableCell>{user?.facultyId}</TableCell>
                        <TableCell className="font-medium">{record.salaryMonth}</TableCell>
                        <TableCell>{formatCurrency(record.monthlySalary)}</TableCell>
                        <TableCell className="text-green-600">{formatCurrency(record.amountPaid)}</TableCell>
                        <TableCell className="text-orange-600">{formatCurrency(record.pendingAmount)}</TableCell>
                        <TableCell>{getStatusBadge(record.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="students" className="space-y-6">

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, roll number, or student ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as FeeStatus | 'all')}>
                  <SelectTrigger className="w-full sm:w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="paid">Fully Paid</SelectItem>
                    <SelectItem value="partially_paid">Partially Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Student List */}
          <Card>
            <CardHeader>
              <CardTitle>Student Fee Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Total Fee</TableHead>
                    <TableHead>Paid</TableHead>
                    <TableHead>Pending</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => {
                    const userData = mockUsers.find(u => u.id === student.studentId);
                    return (
                      <TableRow key={student.studentId}>
                        <TableCell className="font-medium">{userData?.name || 'Unknown'}</TableCell>
                        <TableCell>{userData?.rollNumber || 'N/A'}</TableCell>
                        <TableCell>{userData?.department || 'N/A'}</TableCell>
                        <TableCell>{formatCurrency(student.totalFee)}</TableCell>
                        <TableCell className="text-success">{formatCurrency(student.amountPaid)}</TableCell>
                        <TableCell className="text-destructive">{formatCurrency(student.pendingBalance)}</TableCell>
                        <TableCell>{getStatusBadge(student.status)}</TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedStudent(student.studentId)}
                            className="flex items-center gap-1"
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>



          {/* Student Details Dialog */}
          <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Student Fee Details</DialogTitle>
              </DialogHeader>
              {selectedStudent && (
                <div className="mb-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.id === selectedStudent)?.name || 'Unknown'}</div>
                          <p className="text-xs text-muted-foreground">Student Name</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.id === selectedStudent)?.rollNumber || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Roll Number</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.id === selectedStudent)?.department || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Department</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.id === selectedStudent)?.email || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Email</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
              {selectedStudentData && (
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="transactions">Transactions</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold">{formatCurrency(selectedStudentData.totalFee)}</div>
                          <p className="text-xs text-muted-foreground">Total Fee</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-success">{formatCurrency(selectedStudentData.amountPaid)}</div>
                          <p className="text-xs text-muted-foreground">Amount Paid</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-destructive">{formatCurrency(selectedStudentData.pendingBalance)}</div>
                          <p className="text-xs text-muted-foreground">Pending Balance</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold">{getStatusBadge(selectedStudentData.status)}</div>
                          <p className="text-xs text-muted-foreground">Payment Status</p>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="transactions" className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Transaction ID</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Verified</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedStudentTransactions.map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                            <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className="capitalize">{transaction.paymentMethod.replace('_', ' ')}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-mono text-sm">{transaction.transactionId}</TableCell>
                            <TableCell>
                              <Badge variant={transaction.status === 'successful' ? 'default' : transaction.status === 'pending' ? 'secondary' : 'destructive'}>
                                {transaction.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {transaction.verified ? (
                                <Badge className="bg-success text-success-foreground">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Verified
                                </Badge>
                              ) : (
                                <Badge variant="destructive">
                                  <Clock className="h-3 w-3 mr-1" />
                                  Pending
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              )}
            </DialogContent>
          </Dialog>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FacultyFeeManagementPage;
