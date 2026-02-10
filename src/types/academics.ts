export interface Subject {
  id: string;
  code: string;
  name: string;
  type: 'Theory' | 'Lab';
  semester: string;
  year: string;
  syllabus: string[];
  referenceBooks: string[];
}

export interface LibraryBook {
  id: string;
  bookId: string;
  name: string;
  author: string;
  place: string;
  rackId: string;
  quantity: number;
  subjectId: string;
  category?: string;
  totalCopies?: number;
  availableCopies?: number;
  issuedCopies?: number;
  status?: 'Available' | 'Issued';
}

export interface BookUsage {
  id: string;
  bookId: string;
  bookName: string;
  userId: string;
  userName: string;
  userRole: 'Student' | 'Faculty';
  department: string;
  semester?: string; // for students
  year?: string; // for students
  subjectHandled?: string; // for faculty
  readDate: Date;
  startTime: Date;
  endTime: Date;
  totalReadingDuration: number; // in minutes
  readingStatus: 'Completed' | 'In Progress';
}

export interface LibraryAnalytics {
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  totalReads: number;
  studentsUsingLibrary: number;
  facultyUsingLibrary: number;
  mostReadBook: string;
  leastReadBook: string;
}

export interface BookDetails {
  bookName: string;
  author: string;
  category: string;
  totalReads: number;
  studentReadsCount: number;
  facultyReadsCount: number;
  readingHistory: BookUsage[];
}

export interface UserReadingHistory {
  userId: string;
  userName: string;
  role: 'Student' | 'Faculty';
  totalBooksRead: number;
  totalReadingTime: number; // in minutes
  recentlyReadBook: string;
  completeReadingHistory: BookUsage[];
}

export interface AcademicData {
  subjects: Subject[];
}

export interface LibraryData {
  books: LibraryBook[];
  usageRecords: BookUsage[];
  analytics: LibraryAnalytics;
}
