import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { StudentFee, PaymentTransaction, FeeSummary, PaymentMethod, PaymentStatus, FeeStatus, FeeReport, FacultyPayment, FacultyPaymentTransaction, FacultyPaymentSummary, FacultyPaymentStatus, FacultyPaymentReport } from '@/types/attendance';
import { useAuth } from './AuthContext';

interface FeeContextType {
  // Student fees
  studentFees: StudentFee[];
  paymentTransactions: PaymentTransaction[];
  feeSummary: FeeSummary;
  getStudentFee: (studentId: string) => StudentFee | undefined;
  getStudentTransactions: (studentId: string) => PaymentTransaction[];
  addPayment: (payment: Omit<PaymentTransaction, 'id' | 'verified' | 'verifiedBy' | 'verifiedAt'>) => void;
  verifyPayment: (transactionId: string, verified: boolean, adminId: string, rejectionReason?: string) => void;
  updateFeeSummary: () => void;
  getFilteredStudents: (status?: FeeStatus) => StudentFee[];
  generateFeeReport: (period: 'daily' | 'monthly' | 'semester', startDate: Date, endDate: Date) => FeeReport;

  // Faculty payments
  facultyPayments: FacultyPayment[];
  facultyPaymentTransactions: FacultyPaymentTransaction[];
  facultyPaymentSummary: FacultyPaymentSummary;
  getFacultyPayment: (facultyId: string) => FacultyPayment | undefined;
  getFacultyTransactions: (facultyId: string) => FacultyPaymentTransaction[];
  addFacultyPayment: (payment: Omit<FacultyPaymentTransaction, 'id' | 'verified' | 'verifiedBy' | 'verifiedAt'>) => void;
  verifyFacultyPayment: (transactionId: string, verified: boolean, adminId: string, rejectionReason?: string) => void;
  updateFacultyPaymentSummary: () => void;
  getFilteredFaculty: (status?: FacultyPaymentStatus) => FacultyPayment[];
  generateFacultyPaymentReport: (period: 'this_month' | 'last_6_months' | 'last_1_year') => FacultyPaymentReport;
  getFacultySalarySummary: (facultyId: string, period: 'this_month' | 'last_6_months' | 'last_1_year') => {
    totalSalary: number;
    totalCredited: number;
    totalPending: number;
    currentMonthStatus: 'paid' | 'pending';
  };
  getFacultyMonthlySalaries: (facultyId: string) => {
    salaryMonth: string;
    monthlySalary: number;
    amountPaid: number;
    pendingAmount: number;
    status: 'paid' | 'partially_paid' | 'pending';
  }[];
}

const FeeContext = createContext<FeeContextType | undefined>(undefined);

export const useFee = () => {
  const context = useContext(FeeContext);
  if (!context) {
    throw new Error('useFee must be used within a FeeProvider');
  }
  return context;
};

interface FeeProviderProps {
  children: ReactNode;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const FeeProvider: React.FC<FeeProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [studentFees, setStudentFees] = useState<StudentFee[]>([]);
  const [paymentTransactions, setPaymentTransactions] = useState<PaymentTransaction[]>([]);
  const [feeSummary, setFeeSummary] = useState<FeeSummary>({
    totalCollected: 0,
    totalPending: 0,
    studentsWithPending: 0,
  });

  // Faculty payment state
  const [facultyPayments, setFacultyPayments] = useState<FacultyPayment[]>([]);
  const [facultyPaymentTransactions, setFacultyPaymentTransactions] = useState<FacultyPaymentTransaction[]>([]);
  const [facultyPaymentSummary, setFacultyPaymentSummary] = useState<FacultyPaymentSummary>({
    totalSalaryPayable: 0,
    totalSalaryPaid: 0,
    totalSalaryPending: 0,
    facultyWithPendingSalary: 0,
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  };

  const fetchStudentFees = useCallback(async () => {
    if (!user) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/fees`, {
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          setStudentFees(data);
        } else {
          // Single student fee
          setStudentFees([data]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch student fees:', error);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchStudentFees();
    }
  }, [user, fetchStudentFees]);

  // Update summaries when data changes
  useEffect(() => {
    const totalCollected = studentFees.reduce((sum, fee) => sum + fee.amountPaid, 0);
    const totalPending = studentFees.reduce((sum, fee) => sum + fee.pendingBalance, 0);
    const studentsWithPending = studentFees.filter(fee => fee.pendingBalance > 0).length;

    setFeeSummary({
      totalCollected,
      totalPending,
      studentsWithPending,
    });

    const totalSalaryPayable = facultyPayments.reduce((sum, payment) => sum + payment.monthlySalary, 0);
    const totalSalaryPaid = facultyPayments.reduce((sum, payment) => sum + payment.amountPaid, 0);
    const totalSalaryPending = facultyPayments.reduce((sum, payment) => sum + payment.pendingBalance, 0);
    const facultyWithPendingSalary = facultyPayments.filter(payment => payment.pendingBalance > 0).length;

    setFacultyPaymentSummary({
      totalSalaryPayable,
      totalSalaryPaid,
      totalSalaryPending,
      facultyWithPendingSalary,
    });
  }, [studentFees, facultyPayments]);

  const updateFeeSummary = useCallback(() => {
    const totalCollected = studentFees.reduce((sum, fee) => sum + fee.amountPaid, 0);
    const totalPending = studentFees.reduce((sum, fee) => sum + fee.pendingBalance, 0);
    const studentsWithPending = studentFees.filter(fee => fee.pendingBalance > 0).length;

    setFeeSummary({
      totalCollected,
      totalPending,
      studentsWithPending,
    });
  }, [studentFees]);

  const getStudentFee = useCallback((studentId: string) => {
    return studentFees.find(fee => fee.studentId === studentId);
  }, [studentFees]);

  const getStudentTransactions = useCallback((studentId: string) => {
    return paymentTransactions.filter(tx => tx.studentId === studentId);
  }, [paymentTransactions]);

  const addPayment = useCallback(async (payment: Omit<PaymentTransaction, 'id' | 'verified' | 'verifiedBy' | 'verifiedAt'>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/fees/payment`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payment),
      });

      if (response.ok) {
        // Refresh fees data
        await fetchStudentFees();
      } else {
        console.error('Failed to add payment');
      }
    } catch (error) {
      console.error('Failed to add payment:', error);
    }
  }, [fetchStudentFees]);

  const verifyPayment = useCallback((transactionId: string, verified: boolean, adminId: string, rejectionReason?: string) => {
    setPaymentTransactions(prev => prev.map(tx => {
      if (tx.id === transactionId) {
        return {
          ...tx,
          verified,
          verifiedBy: verified ? adminId : undefined,
          verifiedAt: verified ? new Date() : undefined,
          rejectionReason: verified ? undefined : rejectionReason,
        };
      }
      return tx;
    }));

    // If rejecting a successful payment, reverse the fee update
    if (!verified) {
      const transaction = paymentTransactions.find(tx => tx.id === transactionId);
      if (transaction && transaction.status === 'successful') {
        setStudentFees(prev => prev.map(fee => {
          if (fee.studentId === transaction.studentId) {
            const newAmountPaid = Math.max(0, fee.amountPaid - transaction.amount);
            const newPendingBalance = fee.totalFee - newAmountPaid;
            let newStatus: FeeStatus = 'pending';

            if (newPendingBalance === 0) {
              newStatus = 'paid';
            } else if (newAmountPaid > 0) {
              newStatus = 'partially_paid';
            }

            return {
              ...fee,
              amountPaid: newAmountPaid,
              pendingBalance: newPendingBalance,
              status: newStatus,
            };
          }
          return fee;
        }));
      }
    }

    updateFeeSummary();
  }, [paymentTransactions, updateFeeSummary]);

  const getFilteredStudents = useCallback((status?: FeeStatus) => {
    if (!status) return studentFees;
    return studentFees.filter(fee => fee.status === status);
  }, [studentFees]);

  const generateFeeReport = useCallback((period: 'daily' | 'monthly' | 'semester', startDate: Date, endDate: Date) => {
    const filteredTransactions = paymentTransactions.filter(tx => {
      const txDate = new Date(tx.date);
      return txDate >= startDate && txDate <= endDate && tx.status === 'successful';
    });

    const totalCollected = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    const totalPending = studentFees.reduce((sum, fee) => sum + fee.pendingBalance, 0);

    const paymentMethodBreakdown: Record<PaymentMethod, number> = {
      gpay: 0,
      phonepe: 0,
      upi: 0,
      bank_transfer: 0,
      cash: 0,
    };

    filteredTransactions.forEach(tx => {
      paymentMethodBreakdown[tx.paymentMethod] += tx.amount;
    });

    return {
      period,
      startDate,
      endDate,
      totalCollected,
      totalPending,
      paymentMethodBreakdown,
      transactions: filteredTransactions,
    };
  }, [paymentTransactions, studentFees]);

  // Faculty payment functions
  const updateFacultyPaymentSummary = useCallback(() => {
    const totalSalaryPayable = facultyPayments.reduce((sum, payment) => sum + payment.monthlySalary, 0);
    const totalSalaryPaid = facultyPayments.reduce((sum, payment) => sum + payment.amountPaid, 0);
    const totalSalaryPending = facultyPayments.reduce((sum, payment) => sum + payment.pendingBalance, 0);
    const facultyWithPendingSalary = facultyPayments.filter(payment => payment.pendingBalance > 0).length;

    setFacultyPaymentSummary({
      totalSalaryPayable,
      totalSalaryPaid,
      totalSalaryPending,
      facultyWithPendingSalary,
    });
  }, [facultyPayments]);

  const getFacultyPayment = useCallback((facultyId: string) => {
    return facultyPayments.find(payment => payment.facultyId === facultyId);
  }, [facultyPayments]);

  const getFacultyTransactions = useCallback((facultyId: string) => {
    return facultyPaymentTransactions.filter(tx => tx.facultyId === facultyId);
  }, [facultyPaymentTransactions]);

  const addFacultyPayment = useCallback((payment: Omit<FacultyPaymentTransaction, 'id' | 'verified' | 'verifiedBy' | 'verifiedAt'>) => {
    const newPayment: FacultyPaymentTransaction = {
      ...payment,
      id: `fpt${Date.now()}`,
      verified: false,
    };

    setFacultyPaymentTransactions(prev => [...prev, newPayment]);

    // Update faculty payment if successful
    if (payment.status === 'successful') {
      setFacultyPayments(prev => prev.map(faculty => {
        if (faculty.facultyId === payment.facultyId && faculty.salaryMonth === payment.salaryMonth) {
          const newAmountPaid = faculty.amountPaid + payment.amount;
          const newPendingBalance = Math.max(0, faculty.monthlySalary - newAmountPaid);
          let newStatus: FacultyPaymentStatus = 'pending';

          if (newPendingBalance === 0) {
            newStatus = 'paid';
          } else if (newAmountPaid > 0) {
            newStatus = 'partially_paid';
          }

          return {
            ...faculty,
            amountPaid: newAmountPaid,
            pendingBalance: newPendingBalance,
            paymentStatus: newStatus,
            lastPaymentDate: payment.date,
          };
        }
        return faculty;
      }));
    }

    updateFacultyPaymentSummary();
  }, [updateFacultyPaymentSummary]);

  const verifyFacultyPayment = useCallback((transactionId: string, verified: boolean, adminId: string, rejectionReason?: string) => {
    setFacultyPaymentTransactions(prev => prev.map(tx => {
      if (tx.id === transactionId) {
        return {
          ...tx,
          verified,
          verifiedBy: verified ? adminId : undefined,
          verifiedAt: verified ? new Date() : undefined,
          rejectionReason: verified ? undefined : rejectionReason,
        };
      }
      return tx;
    }));

    // If rejecting a successful payment, reverse the faculty payment update
    if (!verified) {
      const transaction = facultyPaymentTransactions.find(tx => tx.id === transactionId);
      if (transaction && transaction.status === 'successful') {
        setFacultyPayments(prev => prev.map(faculty => {
          if (faculty.facultyId === transaction.facultyId && faculty.salaryMonth === transaction.salaryMonth) {
            const newAmountPaid = Math.max(0, faculty.amountPaid - transaction.amount);
            const newPendingBalance = faculty.monthlySalary - newAmountPaid;
            let newStatus: FacultyPaymentStatus = 'pending';

            if (newPendingBalance === 0) {
              newStatus = 'paid';
            } else if (newAmountPaid > 0) {
              newStatus = 'partially_paid';
            }

            return {
              ...faculty,
              amountPaid: newAmountPaid,
              pendingBalance: newPendingBalance,
              paymentStatus: newStatus,
            };
          }
          return faculty;
        }));
      }
    }

    updateFacultyPaymentSummary();
  }, [facultyPaymentTransactions, updateFacultyPaymentSummary]);

  const getFilteredFaculty = useCallback((status?: FacultyPaymentStatus) => {
    if (!status) return facultyPayments;
    return facultyPayments.filter(payment => payment.paymentStatus === status);
  }, [facultyPayments]);

  const generateFacultyPaymentReport = useCallback((period: 'this_month' | 'last_6_months' | 'last_1_year') => {
    const now = new Date();
    let startDate: Date;
    const endDate: Date = now;

    switch (period) {
      case 'this_month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'last_6_months':
        startDate = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
        break;
      case 'last_1_year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
    }

    const filteredTransactions = facultyPaymentTransactions.filter(tx => {
      const txDate = new Date(tx.date);
      return txDate >= startDate && txDate <= endDate && tx.status === 'successful';
    });

    const totalPaid = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    const totalPending = facultyPayments.reduce((sum, payment) => sum + payment.pendingBalance, 0);

    const paymentMethodBreakdown: Record<PaymentMethod, number> = {
      gpay: 0,
      phonepe: 0,
      upi: 0,
      bank_transfer: 0,
      cash: 0,
    };

    filteredTransactions.forEach(tx => {
      paymentMethodBreakdown[tx.paymentMethod] += tx.amount;
    });

    return {
      period,
      startDate,
      endDate,
      totalPaid,
      totalPending,
      paymentMethodBreakdown,
      transactions: filteredTransactions,
    };
  }, [facultyPaymentTransactions, facultyPayments]);

  const getFacultySalarySummary = useCallback((facultyId: string, period: 'this_month' | 'last_6_months' | 'last_1_year') => {
    const now = new Date();
    let startDate: Date;
    const endDate: Date = now;

    switch (period) {
      case 'this_month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'last_6_months':
        startDate = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
        break;
      case 'last_1_year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
    }

    // Get faculty payment data
    const facultyPayment = facultyPayments.find(fp => fp.facultyId === facultyId);
    if (!facultyPayment) {
      return {
        totalSalary: 0,
        totalCredited: 0,
        totalPending: 0,
        currentMonthStatus: 'pending' as const,
      };
    }

    // Filter transactions for the period
    const periodTransactions = facultyPaymentTransactions.filter(tx => {
      const txDate = new Date(tx.date);
      return tx.facultyId === facultyId && txDate >= startDate && txDate <= endDate && tx.status === 'successful';
    });

    const totalCredited = periodTransactions.reduce((sum, tx) => sum + tx.amount, 0);

    // For this month, check if current month salary is fully paid
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentMonthTransactions = facultyPaymentTransactions.filter(tx => {
      const txDate = new Date(tx.date);
      return tx.facultyId === facultyId &&
             tx.salaryMonth === 'Mar 2026' && // Assuming current month
             txDate >= currentMonth &&
             tx.status === 'successful';
    });

    const currentMonthCredited = currentMonthTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    const currentMonthStatus: 'paid' | 'pending' = currentMonthCredited >= facultyPayment.monthlySalary ? 'paid' : 'pending';

    return {
      totalSalary: facultyPayment.monthlySalary,
      totalCredited,
      totalPending: facultyPayment.pendingBalance,
      currentMonthStatus,
    };
  }, [facultyPayments, facultyPaymentTransactions]);

  const getFacultyMonthlySalaries = useCallback((facultyId: string) => {
    const now = new Date();
    const monthlySalaries = [];

    // Generate last 6 months (current + 5 previous)
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      const salaryMonth = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

      // Find faculty payment for this specific month
      const facultyPayment = facultyPayments.find(fp => fp.facultyId === facultyId && fp.salaryMonth === salaryMonth);
      if (!facultyPayment) continue;

      // Get transactions for this specific month
      const monthTransactions = facultyPaymentTransactions.filter(tx => {
        const txDate = new Date(tx.date);
        return tx.facultyId === facultyId &&
               tx.salaryMonth === salaryMonth &&
               tx.status === 'successful';
      });

      const amountPaid = monthTransactions.reduce((sum, tx) => sum + tx.amount, 0);
      const pendingAmount = Math.max(0, facultyPayment.monthlySalary - amountPaid);

      let status: 'paid' | 'partially_paid' | 'pending' = 'pending';
      if (amountPaid >= facultyPayment.monthlySalary) {
        status = 'paid';
      } else if (amountPaid > 0) {
        status = 'partially_paid';
      }

      monthlySalaries.push({
        salaryMonth,
        monthlySalary: facultyPayment.monthlySalary,
        amountPaid,
        pendingAmount,
        status,
      });
    }

    return monthlySalaries;
  }, [facultyPayments, facultyPaymentTransactions]);

  const value: FeeContextType = {
    studentFees,
    paymentTransactions,
    feeSummary,
    getStudentFee,
    getStudentTransactions,
    addPayment,
    verifyPayment,
    updateFeeSummary,
    getFilteredStudents,
    generateFeeReport,
    // Faculty payments
    facultyPayments,
    facultyPaymentTransactions,
    facultyPaymentSummary,
    getFacultyPayment,
    getFacultyTransactions,
    addFacultyPayment,
    verifyFacultyPayment,
    updateFacultyPaymentSummary,
    getFilteredFaculty,
    generateFacultyPaymentReport,
    getFacultySalarySummary,
    getFacultyMonthlySalaries,
  };

  return (
    <FeeContext.Provider value={value}>
      {children}
    </FeeContext.Provider>
  );
};
