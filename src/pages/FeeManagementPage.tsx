  import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Download, Plus, Eye, CheckCircle, XCircle, AlertTriangle, CreditCard, Smartphone, Banknote, Building2, Wallet, FileText, Calendar, Mail, MapPin, GraduationCap, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/MockAuthContext';
import { useFee } from '@/contexts/MockFeeContext';
import { FeeStatus, PaymentMethod, PaymentStatus } from '@/types/attendance';
import { mockUsers } from '@/data/mockData';

const FeeManagementPage = () => {
  const { user } = useAuth();
  const { studentFees, paymentTransactions, feeSummary, getStudentTransactions, addPayment, verifyPayment, getFilteredStudents, generateFeeReport, facultyPayments, facultyPaymentTransactions, facultyPaymentSummary, getFacultyTransactions, addFacultyPayment, verifyFacultyPayment, getFilteredFaculty, generateFacultyPaymentReport } = useFee();

  // Student fees state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FeeStatus | 'all'>('all');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isVerifyDialogOpen, setIsVerifyDialogOpen] = useState(false);
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null);
  const [verificationAction, setVerificationAction] = useState<'verify' | 'reject'>('verify');
  const [rejectionReason, setRejectionReason] = useState('');

  // Faculty payments state
  const [facultySearchTerm, setFacultySearchTerm] = useState('');
  const [facultyStatusFilter, setFacultyStatusFilter] = useState<FeeStatus | 'all'>('all');
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [isAddFacultyPaymentOpen, setIsAddFacultyPaymentOpen] = useState(false);
  const [isFacultyVerifyDialogOpen, setIsFacultyVerifyDialogOpen] = useState(false);
  const [isFacultyReportDialogOpen, setIsFacultyReportDialogOpen] = useState(false);
  const [selectedFacultyTransaction, setSelectedFacultyTransaction] = useState<string | null>(null);
  const [facultyVerificationAction, setFacultyVerificationAction] = useState<'verify' | 'reject'>('verify');
  const [facultyRejectionReason, setFacultyRejectionReason] = useState('');

  // Report form state
  const [reportPeriod, setReportPeriod] = useState<'daily' | 'monthly' | 'semester'>('monthly');
  const [reportStartDate, setReportStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [reportEndDate, setReportEndDate] = useState(new Date());

  // New payment form state
  const [newPayment, setNewPayment] = useState({
    studentId: '',
    amount: 0,
    paymentMethod: 'gpay' as PaymentMethod,
    transactionId: '',
    status: 'successful' as PaymentStatus,
  });

  // New faculty payment form state
  const [newFacultyPayment, setNewFacultyPayment] = useState({
    facultyId: '',
    salaryMonth: 'Mar 2026',
    amount: 0,
    paymentMethod: 'bank_transfer' as PaymentMethod,
    transactionId: '',
    status: 'successful' as PaymentStatus,
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Filter students based on search and status
  const filteredStudents = useMemo(() => {
    let filtered = statusFilter === 'all' ? studentFees : getFilteredStudents(statusFilter);

    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mockUsers.find(u => u.id === student.studentId)?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mockUsers.find(u => u.id === student.studentId)?.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [studentFees, statusFilter, searchTerm, getFilteredStudents]);

  // Filter faculty based on search and status
  const filteredFaculty = useMemo(() => {
    let filtered = facultyStatusFilter === 'all' ? facultyPayments : getFilteredFaculty(facultyStatusFilter);

    if (facultySearchTerm) {
      filtered = filtered.filter(faculty =>
        faculty.facultyId.toLowerCase().includes(facultySearchTerm.toLowerCase()) ||
        mockUsers.find(u => u.facultyId === faculty.facultyId)?.name.toLowerCase().includes(facultySearchTerm.toLowerCase()) ||
        mockUsers.find(u => u.facultyId === faculty.facultyId)?.department?.toLowerCase().includes(facultySearchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [facultyPayments, facultyStatusFilter, facultySearchTerm, getFilteredFaculty]);

  // Access control - Allow admin, faculty, and student roles to access this page
  const hasAccess = user?.role === 'admin' || user?.role === 'faculty' || user?.role === 'student';

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-muted-foreground">You do not have permission to access fee management.</p>
        </div>
      </div>
    );
  }

  const getPaymentMethodIcon = (method: PaymentMethod) => {
    switch (method) {
      case 'gpay': return <Wallet className="h-4 w-4 text-green-600" />;
      case 'phonepe': return <Smartphone className="h-4 w-4 text-purple-600" />;
      case 'upi': return <CreditCard className="h-4 w-4 text-blue-600" />;
      case 'bank_transfer': return <Building2 className="h-4 w-4 text-gray-600" />;
      case 'cash': return <Banknote className="h-4 w-4 text-yellow-600" />;
      default: return <CreditCard className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: FeeStatus) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-success text-success-foreground">Paid</Badge>;
      case 'partially_paid':
        return <Badge className="bg-warning text-warning-foreground">Partially Paid</Badge>;
      case 'pending':
        return <Badge variant="destructive">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const handleAddPayment = () => {
    if (newPayment.studentId && newPayment.amount > 0) {
      addPayment({
        studentId: newPayment.studentId,
        amount: newPayment.amount,
        paymentMethod: newPayment.paymentMethod,
        transactionId: newPayment.transactionId,
        date: new Date(),
        status: newPayment.status,
      });
      setNewPayment({
        studentId: '',
        amount: 0,
        paymentMethod: 'gpay',
        transactionId: '',
        status: 'successful',
      });
      setIsAddPaymentOpen(false);
    }
  };

  const handleVerifyPayment = () => {
    if (selectedTransaction) {
      verifyPayment(selectedTransaction, verificationAction === 'verify', user.id, rejectionReason);
      setIsVerifyDialogOpen(false);
      setSelectedTransaction(null);
      setRejectionReason('');
    }
  };

  const handleAddFacultyPayment = () => {
    if (newFacultyPayment.facultyId && newFacultyPayment.amount > 0) {
      addFacultyPayment({
        facultyId: newFacultyPayment.facultyId,
        salaryMonth: newFacultyPayment.salaryMonth,
        amount: newFacultyPayment.amount,
        paymentMethod: newFacultyPayment.paymentMethod,
        transactionId: newFacultyPayment.transactionId,
        date: new Date(),
        status: newFacultyPayment.status,
      });
      setNewFacultyPayment({
        facultyId: '',
        salaryMonth: 'Mar 2026',
        amount: 0,
        paymentMethod: 'bank_transfer',
        transactionId: '',
        status: 'successful',
      });
      setIsAddFacultyPaymentOpen(false);
    }
  };

  const handleVerifyFacultyPayment = () => {
    if (selectedFacultyTransaction) {
      verifyFacultyPayment(selectedFacultyTransaction, facultyVerificationAction === 'verify', user.id, facultyRejectionReason);
      setIsFacultyVerifyDialogOpen(false);
      setSelectedFacultyTransaction(null);
      setFacultyRejectionReason('');
    }
  };

  const selectedStudentData = selectedStudent ? studentFees.find(f => f.studentId === selectedStudent) : null;
  const selectedStudentTransactions = selectedStudent ? getStudentTransactions(selectedStudent) : [];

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
          <motion.h1
            className="font-display text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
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
            💰 Fee Management 💳
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Track and manage student fee payments and faculty salary payments ✨📊💸
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          animate={{
            scale: [1, 1.02, 1],
            rotate: [0, 1, -1, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Button variant="gradient" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export All Reports 📈
          </Button>
        </motion.div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Fees Collected 💰', value: formatCurrency(feeSummary.totalCollected), icon: '💰', color: 'text-green-500', bg: 'from-green-50 to-green-100', border: 'border-green-200', text: 'text-green-800' },
          { label: 'Total Fees Pending ⏳', value: formatCurrency(feeSummary.totalPending), icon: '⏳', color: 'text-red-500', bg: 'from-red-50 to-red-100', border: 'border-red-200', text: 'text-red-800' },
          { label: 'Total Salary Paid 💼', value: formatCurrency(facultyPaymentSummary.totalSalaryPaid), icon: '💼', color: 'text-blue-500', bg: 'from-blue-50 to-blue-100', border: 'border-blue-200', text: 'text-blue-800' },
          { label: 'Faculty Pending Salary 👨‍🏫', value: facultyPaymentSummary.facultyWithPendingSalary.toString(), icon: '👨‍🏫', color: 'text-orange-500', bg: 'from-orange-50 to-orange-100', border: 'border-orange-200', text: 'text-orange-800' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card className={`p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${stat.bg} ${stat.border} border-2 shadow-lg`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`text-3xl font-bold ${stat.text} mb-1`}
                  >
                    {stat.value}
                  </motion.p>
                  <p className={`text-sm font-medium ${stat.text} opacity-90`}>{stat.label} 📊</p>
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
                  className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm"
                >
                  <span className={`text-5xl ${stat.color} drop-shadow-lg`}>{stat.icon}</span>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Tabs */}
      <Tabs defaultValue="student-fees" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overall-data">Overall Data</TabsTrigger>
          <TabsTrigger value="student-fees">Student Fees</TabsTrigger>
          <TabsTrigger value="faculty-payments">Faculty Payments</TabsTrigger>
          <TabsTrigger value="monthly-records">Monthly Salary Records</TabsTrigger>
          <TabsTrigger value="faculty-contacts">Faculty Contacts</TabsTrigger>
        </TabsList>

        <TabsContent value="overall-data" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div>
              <motion.h2
                className="text-3xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                📊 Overall Fee Management Data 📈
              </motion.h2>
              <p className="mt-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                Complete financial overview combining student fees and faculty salaries 💰✨
              </p>
            </div>
          </motion.div>

          {/* Overall Summary Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { label: 'Total Revenue 💰', value: formatCurrency(feeSummary.totalCollected + facultyPaymentSummary.totalSalaryPaid), icon: '💰', color: 'text-green-500', bg: 'from-green-50 to-green-100', border: 'border-green-200', text: 'text-green-800' },
              { label: 'Total Outstanding ⏳', value: formatCurrency(feeSummary.totalPending + facultyPaymentSummary.facultyWithPendingSalary * 50000), icon: '⏳', color: 'text-red-500', bg: 'from-red-50 to-red-100', border: 'border-red-200', text: 'text-red-800' },
              { label: 'Active Students 👨‍🎓', value: studentFees.length.toString(), icon: '👨‍🎓', color: 'text-blue-500', bg: 'from-blue-50 to-blue-100', border: 'border-blue-200', text: 'text-blue-800' },
              { label: 'Active Faculty 👨‍🏫', value: new Set(facultyPayments.map(f => f.facultyId)).size.toString(), icon: '👨‍🏫', color: 'text-purple-500', bg: 'from-purple-50 to-purple-100', border: 'border-purple-200', text: 'text-purple-800' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className={`p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${stat.bg} ${stat.border} border-2 shadow-lg`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <motion.p
                        key={stat.value}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`text-3xl font-bold ${stat.text} mb-1`}
                      >
                        {stat.value}
                      </motion.p>
                      <p className={`text-sm font-medium ${stat.text} opacity-90`}>{stat.label}</p>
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
                      className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm"
                    >
                      <span className={`text-5xl ${stat.color} drop-shadow-lg`}>{stat.icon}</span>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Combined Financial Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Student Fee Summary */}
            <Card className="bg-gradient-to-br from-blue-50/30 to-purple-50/30 border-2 border-blue-200/50">
              <CardHeader>
                <CardTitle className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">👨‍🎓 Student Fee Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-800">{formatCurrency(feeSummary.totalCollected)}</div>
                    <p className="text-sm text-green-600">Total Collected</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
                    <div className="text-2xl font-bold text-red-800">{formatCurrency(feeSummary.totalPending)}</div>
                    <p className="text-sm text-red-600">Total Pending</p>
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                  <div className="text-lg font-bold text-blue-800">
                    {feeSummary.totalCollected > 0 ? ((feeSummary.totalCollected / (feeSummary.totalCollected + feeSummary.totalPending)) * 100).toFixed(1) : '0.0'}%
                  </div>
                  <p className="text-sm text-blue-600">Collection Rate</p>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Salary Summary */}
            <Card className="bg-gradient-to-br from-purple-50/30 to-pink-50/30 border-2 border-purple-200/50">
              <CardHeader>
                <CardTitle className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">👨‍🏫 Faculty Salary Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-800">{formatCurrency(facultyPaymentSummary.totalSalaryPaid)}</div>
                    <p className="text-sm text-green-600">Total Paid</p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                    <div className="text-2xl font-bold text-orange-800">{facultyPaymentSummary.facultyWithPendingSalary}</div>
                    <p className="text-sm text-orange-600">Pending Payments</p>
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                  <div className="text-lg font-bold text-purple-800">
                    {new Set(facultyPayments.map(f => f.facultyId)).size}
                  </div>
                  <p className="text-sm text-purple-600">Active Faculty</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">📋 Recent Transactions Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-blue-700">💳 Recent Student Payments</h4>
                    <div className="space-y-2">
                      {paymentTransactions.slice(0, 3).map((transaction, index) => {
                        const studentData = mockUsers.find(u => u.id === transaction.studentId);
                        return (
                          <motion.div
                            key={transaction.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200"
                          >
                            <div>
                              <p className="font-medium text-blue-800">{studentData?.name || 'Unknown'}</p>
                              <p className="text-sm text-blue-600">{new Date(transaction.date).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-blue-800">{formatCurrency(transaction.amount)}</p>
                              <Badge variant={transaction.status === 'successful' ? 'default' : 'secondary'} className="text-xs">
                                {transaction.status}
                              </Badge>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-purple-700">💼 Recent Faculty Payments</h4>
                    <div className="space-y-2">
                      {facultyPaymentTransactions.slice(0, 3).map((transaction, index) => {
                        const facultyData = mockUsers.find(u => u.facultyId === transaction.facultyId);
                        return (
                          <motion.div
                            key={transaction.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="flex justify-between items-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200"
                          >
                            <div>
                              <p className="font-medium text-purple-800">{facultyData?.name || 'Unknown'}</p>
                              <p className="text-sm text-purple-600">{transaction.salaryMonth}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-purple-800">{formatCurrency(transaction.amount)}</p>
                              <Badge variant={transaction.status === 'successful' ? 'default' : 'secondary'} className="text-xs">
                                {transaction.status}
                              </Badge>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Health Indicators */}
          <Card>
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">📊 Financial Health Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border-2 border-green-200"
                  >
                    <div className="text-4xl mb-2">💰</div>
                    <div className="text-2xl font-bold text-green-800">
                      {formatCurrency(feeSummary.totalCollected + facultyPaymentSummary.totalSalaryPaid)}
                    </div>
                    <p className="text-green-600 font-medium">Total Financial Flow</p>
                    <p className="text-sm text-green-500 mt-1">Combined revenue & payments</p>
                  </motion.div>
                </div>

                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200"
                  >
                    <div className="text-4xl mb-2">📈</div>
                    <div className="text-2xl font-bold text-blue-800">
                      {((feeSummary.totalCollected / Math.max(feeSummary.totalCollected + feeSummary.totalPending, 1)) * 100).toFixed(1)}%
                    </div>
                    <p className="text-blue-600 font-medium">Student Collection Rate</p>
                    <p className="text-sm text-blue-500 mt-1">Fee payment efficiency</p>
                  </motion.div>
                </div>

                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200"
                  >
                    <div className="text-4xl mb-2">👥</div>
                    <div className="text-2xl font-bold text-purple-800">
                      {studentFees.length + new Set(facultyPayments.map(f => f.facultyId)).size}
                    </div>
                    <p className="text-purple-600 font-medium">Total Active Members</p>
                    <p className="text-sm text-purple-500 mt-1">Students + Faculty</p>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="student-fees" className="space-y-6 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-pink-50/30 p-6 rounded-xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="text-center">
              <motion.h2
                className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                💰 Student Fee Management 💳
              </motion.h2>
              <motion.p
                className="text-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Track and manage student fee payments with ease ✨📊💸
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex justify-end"
          >
            <Button
              onClick={() => setIsAddPaymentOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="h-4 w-4" />
              ➕ Add Payment
            </Button>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="bg-gradient-to-r from-white via-blue-50/50 to-purple-50/50 border-2 border-blue-200/50 shadow-xl">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-500" />
                      <Input
                        placeholder="🔍 Search by name, roll number, or student ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-2 border-blue-200 focus:border-blue-400 bg-white/80 backdrop-blur-sm"
                      />
                    </div>
                  </div>
                  <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as FeeStatus | 'all')}>
                    <SelectTrigger className="w-full sm:w-48 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
                      <Filter className="h-4 w-4 mr-2 text-blue-600" />
                      <SelectValue placeholder="📊 Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">👥 All Students</SelectItem>
                      <SelectItem value="paid">✅ Fully Paid</SelectItem>
                      <SelectItem value="partially_paid">⚠️ Partially Paid</SelectItem>
                      <SelectItem value="pending">⏳ Pending</SelectItem>
                    </SelectContent>
                  </Select>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100"
                      onClick={() => setIsReportDialogOpen(true)}
                    >
                      <Download className="h-4 w-4 text-purple-600" />
                      📈 Export Report
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

      {/* Student List */}
      <Card className="bg-gradient-to-br from-blue-50/30 to-purple-50/30 border-2 border-blue-200/50">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">👨‍🎓 Student Fee Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="bg-gradient-to-r from-blue-100/50 to-purple-100/50">
              <TableRow>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-blue-50/50 to-indigo-50/50">👨‍🎓 Student</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-purple-50/50 to-pink-50/50">🎓 Roll Number</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-indigo-50/50 to-purple-50/50">🏫 Department</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-green-50/50 to-emerald-50/50">💰 Total Fee</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-emerald-50/50 to-teal-50/50">✅ Paid</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-red-50/50 to-rose-50/50">❌ Pending</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-yellow-50/50 to-orange-50/50">📊 Status</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-cyan-50/50 to-blue-50/50">📅 Last Payment</TableHead>
                <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-violet-50/50 to-purple-50/50">⚡ Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student, index) => {
                const userData = mockUsers.find(u => u.id === student.studentId);
                return (
                  <motion.tr
                    key={student.studentId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.01, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                    className="hover:bg-blue-50/50 transition-colors duration-200"
                  >
                    <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      👨‍🎓 {userData?.name || 'Unknown'}
                    </TableCell>
                    <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-mono">
                      🎓 {userData?.rollNumber || 'N/A'}
                    </TableCell>
                    <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      🏫 {userData?.department || 'N/A'}
                    </TableCell>
                    <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">
                      💰 {formatCurrency(student.totalFee)}
                    </TableCell>
                    <TableCell className="text-green-600 font-bold bg-green-50/50">
                      ✅ {formatCurrency(student.amountPaid)}
                    </TableCell>
                    <TableCell className="text-red-600 font-bold bg-red-50/50">
                      ❌ {formatCurrency(student.pendingBalance)}
                    </TableCell>
                    <TableCell>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {getStatusBadge(student.status)}
                      </motion.div>
                    </TableCell>
                    <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      📅 {student.lastPaymentDate ? new Date(student.lastPaymentDate).toLocaleDateString() : 'Never'}
                    </TableCell>
                    <TableCell>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedStudent(student.studentId)}
                          className="flex items-center gap-1 bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border border-indigo-200"
                        >
                          <Eye className="h-4 w-4 text-indigo-600" />
                          👁️ View Details
                        </Button>
                      </motion.div>
                    </TableCell>
                  </motion.tr>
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
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedStudentTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                        <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getPaymentMethodIcon(transaction.paymentMethod)}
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
                              <XCircle className="h-3 w-3 mr-1" />
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {!transaction.verified && (
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedTransaction(transaction.id);
                                  setVerificationAction('verify');
                                  setIsVerifyDialogOpen(true);
                                }}
                                className="text-success hover:text-success"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedTransaction(transaction.id);
                                  setVerificationAction('reject');
                                  setIsVerifyDialogOpen(true);
                                }}
                                className="text-destructive hover:text-destructive"
                              >
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </div>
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

      {/* Add Payment Dialog */}
      <Dialog open={isAddPaymentOpen} onOpenChange={setIsAddPaymentOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Payment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="student">Student</Label>
              <Select value={newPayment.studentId} onValueChange={(value) => setNewPayment({...newPayment, studentId: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>
                <SelectContent>
                  {studentFees.map((student) => {
                    const userData = mockUsers.find(u => u.id === student.studentId);
                    return (
                      <SelectItem key={student.studentId} value={student.studentId}>
                        {userData?.name} ({userData?.rollNumber})
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                value={newPayment.amount}
                onChange={(e) => setNewPayment({...newPayment, amount: parseFloat(e.target.value) || 0})}
                placeholder="Enter amount"
              />
            </div>
            <div>
              <Label htmlFor="method">Payment Method</Label>
              <Select value={newPayment.paymentMethod} onValueChange={(value) => setNewPayment({...newPayment, paymentMethod: value as PaymentMethod})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpay">Google Pay</SelectItem>
                  <SelectItem value="phonepe">PhonePe</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="transactionId">Transaction ID</Label>
              <Input
                id="transactionId"
                value={newPayment.transactionId}
                onChange={(e) => setNewPayment({...newPayment, transactionId: e.target.value})}
                placeholder="Enter transaction ID"
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={newPayment.status} onValueChange={(value) => setNewPayment({...newPayment, status: value as PaymentStatus})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="successful">Successful</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddPaymentOpen(false)}>Cancel</Button>
              <Button onClick={handleAddPayment}>Add Payment</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Verification Dialog */}
      <Dialog open={isVerifyDialogOpen} onOpenChange={setIsVerifyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {verificationAction === 'verify' ? 'Verify Payment' : 'Reject Payment'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>
              Are you sure you want to {verificationAction === 'verify' ? 'verify' : 'reject'} this payment?
            </p>
            {verificationAction === 'reject' && (
              <div>
                <Label htmlFor="reason">Rejection Reason</Label>
                <Textarea
                  id="reason"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Enter reason for rejection"
                />
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsVerifyDialogOpen(false)}>Cancel</Button>
              <Button
                onClick={handleVerifyPayment}
                variant={verificationAction === 'verify' ? 'default' : 'destructive'}
              >
                {verificationAction === 'verify' ? 'Verify' : 'Reject'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

          </TabsContent>

        <TabsContent value="faculty-payments" className="space-y-6 bg-gradient-to-br from-purple-50/30 via-pink-50/20 to-red-50/30 p-6 rounded-xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="text-center">
              <motion.h2
                className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                👨‍🏫 Faculty Salary Management 💼
              </motion.h2>
              <motion.p
                className="text-lg bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-semibold"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Manage faculty salary payments and compensation tracking ✨📊💰
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex justify-end"
          >
            <Button
              onClick={() => setIsAddFacultyPaymentOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="h-4 w-4" />
              ➕ Add Salary Payment
            </Button>
          </motion.div>

          {/* Faculty Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="bg-gradient-to-r from-white via-purple-50/50 to-pink-50/50 border-2 border-purple-200/50 shadow-xl">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-purple-500" />
                      <Input
                        placeholder="🔍 Search by name, faculty ID, or department..."
                        value={facultySearchTerm}
                        onChange={(e) => setFacultySearchTerm(e.target.value)}
                        className="pl-10 border-2 border-purple-200 focus:border-purple-400 bg-white/80 backdrop-blur-sm"
                      />
                    </div>
                  </div>
                  <Select value={facultyStatusFilter} onValueChange={(value) => setFacultyStatusFilter(value as FeeStatus | 'all')}>
                    <SelectTrigger className="w-full sm:w-48 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
                      <Filter className="h-4 w-4 mr-2 text-purple-600" />
                      <SelectValue placeholder="📊 Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">👥 All Faculty</SelectItem>
                      <SelectItem value="paid">✅ Fully Paid</SelectItem>
                      <SelectItem value="partially_paid">⚠️ Partially Paid</SelectItem>
                      <SelectItem value="pending">⏳ Pending</SelectItem>
                    </SelectContent>
                  </Select>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="flex items-center gap-2 bg-gradient-to-r from-pink-50 to-purple-50 border-2 border-pink-200 hover:bg-gradient-to-r hover:from-pink-100 hover:to-purple-100"
                      onClick={() => setIsFacultyReportDialogOpen(true)}
                    >
                      <Download className="h-4 w-4 text-pink-600" />
                      📈 Export Report
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Faculty List */}
          <Card className="bg-gradient-to-br from-purple-50/30 to-pink-50/30 border-2 border-purple-200/50">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">👨‍🏫 Faculty Salary Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-gradient-to-r from-purple-100/50 to-pink-100/50">
                  <TableRow>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-purple-50/50 to-indigo-50/50">👨‍🏫 Faculty</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-pink-50/50 to-purple-50/50">🎓 Faculty ID</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-indigo-50/50 to-purple-50/50">🏫 Department</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-green-50/50 to-emerald-50/50">📅 Salary Month</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-emerald-50/50 to-teal-50/50">💰 Monthly Salary</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-teal-50/50 to-cyan-50/50">✅ Paid</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-red-50/50 to-rose-50/50">❌ Pending</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-yellow-50/50 to-orange-50/50">📊 Status</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold bg-gradient-to-br from-violet-50/50 to-purple-50/50">⚡ Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFaculty.map((faculty, index) => {
                    const userData = mockUsers.find(u => u.facultyId === faculty.facultyId);
                    return (
                      <motion.tr
                        key={`${faculty.facultyId}-${faculty.salaryMonth}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        whileHover={{ scale: 1.01, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                        className="hover:bg-blue-50/50 transition-colors duration-200"
                      >
                        <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          👨‍🏫 {userData?.name || 'Unknown'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-mono">
                          🎓 {userData?.facultyId || 'N/A'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          🏫 {userData?.department || 'N/A'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          📅 {faculty.salaryMonth}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">
                          💰 {formatCurrency(faculty.monthlySalary)}
                        </TableCell>
                        <TableCell className="text-green-600 font-bold bg-green-50/50">
                          ✅ {formatCurrency(faculty.amountPaid)}
                        </TableCell>
                        <TableCell className="text-red-600 font-bold bg-red-50/50">
                          ❌ {formatCurrency(faculty.pendingBalance)}
                        </TableCell>
                        <TableCell>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            {getStatusBadge(faculty.paymentStatus)}
                          </motion.div>
                        </TableCell>
                        <TableCell>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedFaculty(faculty.facultyId)}
                              className="flex items-center gap-1 bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border border-indigo-200"
                            >
                              <Eye className="h-4 w-4 text-indigo-600" />
                              👁️ View Details
                            </Button>
                          </motion.div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Faculty Details Dialog */}
          <Dialog open={!!selectedFaculty} onOpenChange={() => setSelectedFaculty(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Faculty Salary Details</DialogTitle>
              </DialogHeader>
              {selectedFaculty && (
                <div className="mb-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.facultyId === selectedFaculty)?.name || 'Unknown'}</div>
                          <p className="text-xs text-muted-foreground">Faculty Name</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.facultyId === selectedFaculty)?.facultyId || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Faculty ID</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.facultyId === selectedFaculty)?.department || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Department</p>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mockUsers.find(u => u.facultyId === selectedFaculty)?.email || 'N/A'}</div>
                          <p className="text-xs text-muted-foreground">Email</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
              {selectedFaculty && (
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="transactions">Transactions</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4">
                    {facultyPayments.filter(f => f.facultyId === selectedFaculty).map((faculty) => (
                      <div key={faculty.salaryMonth} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{formatCurrency(faculty.monthlySalary)}</div>
                            <p className="text-xs text-muted-foreground">Monthly Salary</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold text-success">{formatCurrency(faculty.amountPaid)}</div>
                            <p className="text-xs text-muted-foreground">Amount Paid</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold text-destructive">{formatCurrency(faculty.pendingBalance)}</div>
                            <p className="text-xs text-muted-foreground">Pending Balance</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{getStatusBadge(faculty.paymentStatus)}</div>
                            <p className="text-xs text-muted-foreground">Payment Status</p>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="transactions" className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Salary Month</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Transaction ID</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Verified</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getFacultyTransactions(selectedFaculty).map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                            <TableCell>{transaction.salaryMonth}</TableCell>
                            <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getPaymentMethodIcon(transaction.paymentMethod)}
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
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Pending
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {!transaction.verified && (
                                <div className="flex gap-1">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                      setSelectedFacultyTransaction(transaction.id);
                                      setFacultyVerificationAction('verify');
                                      setIsFacultyVerifyDialogOpen(true);
                                    }}
                                    className="text-success hover:text-success"
                                  >
                                    <CheckCircle className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                      setSelectedFacultyTransaction(transaction.id);
                                      setFacultyVerificationAction('reject');
                                      setIsFacultyVerifyDialogOpen(true);
                                    }}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <XCircle className="h-4 w-4" />
                                  </Button>
                                </div>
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

          {/* Add Faculty Payment Dialog */}
          <Dialog open={isAddFacultyPaymentOpen} onOpenChange={setIsAddFacultyPaymentOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Faculty Salary Payment</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="faculty">Faculty</Label>
                  <Select value={newFacultyPayment.facultyId} onValueChange={(value) => setNewFacultyPayment({...newFacultyPayment, facultyId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select faculty" />
                    </SelectTrigger>
                    <SelectContent>
                      {facultyPayments.map((faculty) => {
                        const userData = mockUsers.find(u => u.facultyId === faculty.facultyId);
                        return (
                          <SelectItem key={faculty.facultyId} value={faculty.facultyId}>
                            {userData?.name} ({userData?.facultyId})
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="salaryMonth">Salary Month</Label>
                  <Select value={newFacultyPayment.salaryMonth} onValueChange={(value) => setNewFacultyPayment({...newFacultyPayment, salaryMonth: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mar 2026">Mar 2026</SelectItem>
                      <SelectItem value="Feb 2026">Feb 2026</SelectItem>
                      <SelectItem value="Jan 2026">Jan 2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={newFacultyPayment.amount}
                    onChange={(e) => setNewFacultyPayment({...newFacultyPayment, amount: parseFloat(e.target.value) || 0})}
                    placeholder="Enter amount"
                  />
                </div>
                <div>
                  <Label htmlFor="method">Payment Method</Label>
                  <Select value={newFacultyPayment.paymentMethod} onValueChange={(value) => setNewFacultyPayment({...newFacultyPayment, paymentMethod: value as PaymentMethod})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="gpay">Google Pay</SelectItem>
                      <SelectItem value="phonepe">PhonePe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="transactionId">Transaction ID</Label>
                  <Input
                    id="transactionId"
                    value={newFacultyPayment.transactionId}
                    onChange={(e) => setNewFacultyPayment({...newFacultyPayment, transactionId: e.target.value})}
                    placeholder="Enter transaction ID"
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={newFacultyPayment.status} onValueChange={(value) => setNewFacultyPayment({...newFacultyPayment, status: value as PaymentStatus})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="successful">Successful</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddFacultyPaymentOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddFacultyPayment}>Add Payment</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Faculty Verification Dialog */}
          <Dialog open={isFacultyVerifyDialogOpen} onOpenChange={setIsFacultyVerifyDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {facultyVerificationAction === 'verify' ? 'Verify Faculty Payment' : 'Reject Faculty Payment'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p>
                  Are you sure you want to {facultyVerificationAction === 'verify' ? 'verify' : 'reject'} this faculty payment?
                </p>
                {facultyVerificationAction === 'reject' && (
                  <div>
                    <Label htmlFor="reason">Rejection Reason</Label>
                    <Textarea
                      id="reason"
                      value={facultyRejectionReason}
                      onChange={(e) => setFacultyRejectionReason(e.target.value)}
                      placeholder="Enter reason for rejection"
                    />
                  </div>
                )}
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsFacultyVerifyDialogOpen(false)}>Cancel</Button>
                  <Button
                    onClick={handleVerifyFacultyPayment}
                    variant={facultyVerificationAction === 'verify' ? 'default' : 'destructive'}
                  >
                    {facultyVerificationAction === 'verify' ? 'Verify' : 'Reject'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="monthly-records" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div>
              <motion.h2
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                📊 Monthly Salary Records 📈
              </motion.h2>
              <p className="mt-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                Comprehensive overview of monthly salary payments and faculty compensation 💼✨
              </p>
            </div>
          </motion.div>

          {/* Monthly Salary Summary Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[
              { label: 'Total Monthly Salaries 💰', value: formatCurrency(facultyPaymentSummary.totalSalaryPaid), icon: '💰', color: 'text-green-500', bg: 'from-emerald-50 to-emerald-100', border: 'border-emerald-200', text: 'text-emerald-800' },
              { label: 'Active Faculty Members 👥', value: new Set(facultyPayments.map(f => f.facultyId)).size.toString(), icon: '👥', color: 'text-blue-500', bg: 'from-blue-50 to-blue-100', border: 'border-blue-200', text: 'text-blue-800' },
              { label: 'Average Monthly Salary 📊', value: formatCurrency(facultyPaymentSummary.totalSalaryPaid / Math.max(new Set(facultyPayments.map(f => f.facultyId)).size, 1)), icon: '📊', color: 'text-purple-500', bg: 'from-purple-50 to-purple-100', border: 'border-purple-200', text: 'text-purple-800' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className={`p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${stat.bg} ${stat.border} border-2 shadow-lg`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <motion.p
                        key={stat.value}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`text-3xl font-bold ${stat.text} mb-1`}
                      >
                        {stat.value}
                      </motion.p>
                      <p className={`text-sm font-medium ${stat.text} opacity-90`}>{stat.label}</p>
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
                      className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm"
                    >
                      <span className={`text-5xl ${stat.color} drop-shadow-lg`}>{stat.icon}</span>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Monthly Salary Records Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">
                📅 Monthly Salary Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">📅 Month</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">👥 Faculty Count</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">💰 Total Salaries</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">✅ Paid Salaries</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">⏳ Pending Salaries</TableHead>
                    <TableHead className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent font-bold">📊 Payment Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {['Mar 2026', 'Feb 2026', 'Jan 2026'].map((month, index) => {
                    const monthPayments = facultyPayments.filter(f => f.salaryMonth === month);
                    const totalSalaries = monthPayments.reduce((sum, f) => sum + f.monthlySalary, 0);
                    const paidSalaries = monthPayments.reduce((sum, f) => sum + f.amountPaid, 0);
                    const pendingSalaries = totalSalaries - paidSalaries;
                    const paymentRate = totalSalaries > 0 ? ((paidSalaries / totalSalaries) * 100).toFixed(1) : '0.0';

                    return (
                      <motion.tr
                        key={month}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        whileHover={{ scale: 1.01, backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                        className="hover:bg-purple-50/50 transition-colors duration-200"
                      >
                        <TableCell className="font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                          📅 {month}
                        </TableCell>
                        <TableCell className="font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                          👥 {monthPayments.length}
                        </TableCell>
                        <TableCell className="font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                          💰 {formatCurrency(totalSalaries)}
                        </TableCell>
                        <TableCell className="text-green-600 font-bold bg-green-50/50">
                          ✅ {formatCurrency(paidSalaries)}
                        </TableCell>
                        <TableCell className="text-red-600 font-bold bg-red-50/50">
                          ⏳ {formatCurrency(pendingSalaries)}
                        </TableCell>
                        <TableCell>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-2"
                          >
                            <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                              parseFloat(paymentRate) >= 90 ? 'bg-green-100 text-green-800' :
                              parseFloat(paymentRate) >= 70 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              📊 {paymentRate}%
                            </div>
                          </motion.div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Faculty Salary Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent font-bold">
                👨‍🏫 Faculty Salary Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">👨‍🏫 Faculty</TableHead>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">🎓 Faculty ID</TableHead>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">🏫 Department</TableHead>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">💰 Monthly Salary</TableHead>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">📅 Last Payment</TableHead>
                    <TableHead className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">📊 Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {facultyPayments.slice(0, 10).map((faculty, index) => {
                    const userData = mockUsers.find(u => u.facultyId === faculty.facultyId);
                    const lastTransaction = getFacultyTransactions(faculty.facultyId)
                      .filter(t => t.salaryMonth === faculty.salaryMonth)
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

                    return (
                      <motion.tr
                        key={`${faculty.facultyId}-${faculty.salaryMonth}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                        whileHover={{ scale: 1.01, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                        className="hover:bg-blue-50/50 transition-colors duration-200"
                      >
                        <TableCell className="font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          👨‍🏫 {userData?.name || 'Unknown'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-mono">
                          🎓 {userData?.facultyId || 'N/A'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          🏫 {userData?.department || 'N/A'}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">
                          💰 {formatCurrency(faculty.monthlySalary)}
                        </TableCell>
                        <TableCell className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                          📅 {lastTransaction ? new Date(lastTransaction.date).toLocaleDateString() : 'No Payment'}
                        </TableCell>
                        <TableCell>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            {getStatusBadge(faculty.paymentStatus)}
                          </motion.div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faculty-contacts" className="space-y-6">
          {/* Faculty Contacts content would go here */}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FeeManagementPage;
