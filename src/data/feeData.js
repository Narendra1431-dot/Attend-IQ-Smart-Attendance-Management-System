export const feeData = [
  {
    studentId: 'u4',
    totalFee: 50000,
    amountPaid: 25000,
    pendingBalance: 25000,
    lastPaymentDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    status: 'partially_paid',
    payments: [
      {
        id: 'p1',
        amount: 25000,
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        method: 'gpay',
        transactionId: 'GPAY123456789',
        status: 'successful'
      }
    ]
  },
  {
    studentId: 'u5',
    totalFee: 50000,
    amountPaid: 50000,
    pendingBalance: 0,
    lastPaymentDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    status: 'paid',
    payments: [
      {
        id: 'p2',
        amount: 50000,
        date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        method: 'bank_transfer',
        transactionId: 'BANK987654321',
        status: 'successful'
      }
    ]
  },
  {
    studentId: 'u6',
    totalFee: 50000,
    amountPaid: 0,
    pendingBalance: 50000,
    status: 'pending',
    payments: []
  },
  {
    studentId: 'u7',
    totalFee: 50000,
    amountPaid: 30000,
    pendingBalance: 20000,
    lastPaymentDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: 'partially_paid',
    payments: [
      {
        id: 'p3',
        amount: 30000,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        method: 'phonepe',
        transactionId: 'PHONEPE456789123',
        status: 'successful'
      }
    ]
  },
  {
    studentId: 'u8',
    totalFee: 50000,
    amountPaid: 10000,
    pendingBalance: 40000,
    lastPaymentDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    status: 'partially_paid',
    payments: [
      {
        id: 'p4',
        amount: 10000,
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        method: 'upi',
        transactionId: 'UPI789123456',
        status: 'successful'
      }
    ]
  },
  {
    studentId: 'u9',
    totalFee: 50000,
    amountPaid: 45000,
    pendingBalance: 5000,
    lastPaymentDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: 'partially_paid',
    payments: [
      {
        id: 'p5',
        amount: 45000,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        method: 'cash',
        transactionId: 'CASH321654987',
        status: 'successful'
      }
    ]
  }
];

export const getFeeSummary = () => {
  const totalCollected = feeData.reduce((sum, student) => sum + student.amountPaid, 0);
  const totalPending = feeData.reduce((sum, student) => sum + student.pendingBalance, 0);
  const studentsWithPending = feeData.filter(student => student.pendingBalance > 0).length;

  return {
    totalCollected,
    totalPending,
    studentsWithPending,
    totalStudents: feeData.length
  };
};
