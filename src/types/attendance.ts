export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  department?: string;
  rollNumber?: string;
  facultyId?: string; // Faculty ID number for faculty users
  avatar?: string;
}

export interface Session {
  id: string;
  name: string;
  subject: string;
  facultyId: string;
  facultyName: string;
  department: string;
  startTime: Date;
  endTime: Date;
  qrCode: string;
  isActive: boolean;
  isLocked: boolean; // New field for locking
  createdAt: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
  geoFenceRadius?: number; // in meters, default 100
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  department: string;
  markedAt: Date;
  status: 'present' | 'absent' | 'late' | 'excused';
  verificationMethod: 'qr' | 'manual';
  ipAddress?: string;
  userAgent?: string;
  deviceFingerprint?: string;
  isProxyDetected?: boolean;
  redirectUrl?: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalSessions: number;
  averageAttendance: number;
  activeSessions: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  department: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface AttendanceCorrectionRequest {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  sessionId: string;
  sessionName: string;
  requestedStatus: 'present' | 'absent' | 'late' | 'excused';
  currentStatus: 'present' | 'absent' | 'late' | 'excused';
  reason: string;
  requestedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNote?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
}

export interface AttendanceThreshold {
  id: string;
  department: string;
  threshold: number; // e.g., 75 for 75%
  alertEnabled: boolean;
}

export interface FacultyWorkload {
  facultyId: string;
  facultyName: string;
  department: string;
  totalSessions: number;
  totalHours: number;
  averageSessionDuration: number;
  lastSessionDate: Date;
}

export interface BulkImportResult {
  success: boolean;
  imported: number;
  failed: number;
  errors: string[];
}

// Fee and Payment Management Types
export type PaymentMethod = string;

export type PaymentStatus = 'successful' | 'failed' | 'pending';

export type FeeStatus = 'paid' | 'partially_paid' | 'pending';

export interface StudentFee {
  studentId: string;
  totalFee: number;
  amountPaid: number;
  pendingBalance: number;
  lastPaymentDate?: Date;
  status: FeeStatus;
}

export interface PaymentTransaction {
  id: string;
  studentId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionId: string;
  date: Date;
  status: PaymentStatus;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: Date;
  rejectionReason?: string;
}

export interface FeeSummary {
  totalCollected: number;
  totalPending: number;
  studentsWithPending: number;
}

export interface FeeReport {
  period: 'daily' | 'monthly' | 'semester';
  startDate: Date;
  endDate: Date;
  totalCollected: number;
  totalPending: number;
  paymentMethodBreakdown: Record<PaymentMethod, number>;
  transactions: PaymentTransaction[];
}

// Faculty Payment Types
export type FacultyPaymentStatus = 'paid' | 'partially_paid' | 'pending';

export interface FacultyPayment {
  facultyId: string;
  salaryMonth: string; // e.g., "Mar 2026"
  monthlySalary: number;
  amountPaid: number;
  pendingBalance: number;
  paymentStatus: FacultyPaymentStatus;
  lastPaymentDate?: Date;
}

export interface FacultyPaymentTransaction {
  id: string;
  facultyId: string;
  salaryMonth: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionId: string;
  date: Date;
  status: PaymentStatus;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: Date;
  rejectionReason?: string;
}

export interface FacultyPaymentSummary {
  totalSalaryPayable: number;
  totalSalaryPaid: number;
  totalSalaryPending: number;
  facultyWithPendingSalary: number;
}

export interface FacultyPaymentReport {
  period: 'this_month' | 'last_6_months' | 'last_1_year';
  startDate: Date;
  endDate: Date;
  totalPaid: number;
  totalPending: number;
  paymentMethodBreakdown: Record<PaymentMethod, number>;
  transactions: FacultyPaymentTransaction[];
}

export interface Session {
  id: string;
  name: string;
  subject: string;
  facultyId: string;
  facultyName: string;
  department: string;
  startTime: Date;
  endTime: Date;
  qrCode: string;
  isActive: boolean;
  isLocked: boolean; // New field for locking
  createdAt: Date;
}
