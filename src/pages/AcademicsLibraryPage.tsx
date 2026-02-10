import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Users, Clock, TrendingUp, TrendingDown, Filter, Search, Calendar, BarChart3, Eye, ArrowLeft, Plus, Edit, Trash2, Upload, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useAuth } from '@/contexts/MockAuthContext';
import { useToast } from '@/hooks/use-toast';
import {
  mockAcademicSubjects,
  mockLibraryBooks,
  mockBookUsage,
  mockLibraryAnalytics
} from '@/data/mockData';
import {
  Subject,
  LibraryBook,
  BookUsage,
  LibraryAnalytics,
  BookDetails,
  UserReadingHistory
} from '@/types/academics';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
} as const;

const cardHoverVariants = {
  hover: {
    y: -4,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: { duration: 0.2 }
  }
};

type ViewMode = 'overview' | 'academic' | 'academic-all' | 'library' | 'book-details' | 'user-history';

const AcademicsLibraryPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // CRUD State
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [editingBook, setEditingBook] = useState<LibraryBook | null>(null);
  const [subjectForm, setSubjectForm] = useState({
    name: '',
    code: '',
    type: 'Theory' as 'Theory' | 'Lab',
    semester: '',
    year: '',
    syllabus: [''],
    referenceBooks: ['']
  });
  const [bookForm, setBookForm] = useState({
    bookId: '',
    name: '',
    author: '',
    category: '',
    totalCopies: 1,
    subjectId: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState<{[key: string]: File | null}>({});

  // Filters
  const [roleFilter, setRoleFilter] = useState<'all' | 'Student' | 'Faculty'>('all');
  const [bookFilter, setBookFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [semesterFilter, setSemesterFilter] = useState<string>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'duration' | 'activity'>('latest');

  const handleSubjectClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setViewMode('academic');
  };

  const handleLibraryClick = () => {
    setViewMode('library');
  };

  const handleBookClick = (book: LibraryBook) => {
    setSelectedBook(book);
    setViewMode('book-details');
  };

  const handleUserClick = (userId: string) => {
    setSelectedUser(userId);
    setViewMode('user-history');
  };

  const handleViewAllSubjects = () => {
    setViewMode('academic-all');
  };

  const handleBackToOverview = () => {
    setViewMode('overview');
    setSelectedSubject(null);
    setSelectedBook(null);
    setSelectedUser(null);
  };

  // Filtered and sorted usage data
  const filteredUsageData = useMemo(() => {
    let filtered = mockBookUsage;

    if (roleFilter !== 'all') {
      filtered = filtered.filter(usage => usage.userRole === roleFilter);
    }

    if (bookFilter !== 'all') {
      filtered = filtered.filter(usage => usage.bookId === bookFilter);
    }

    if (departmentFilter !== 'all') {
      filtered = filtered.filter(usage => usage.department === departmentFilter);
    }

    if (semesterFilter !== 'all') {
      filtered = filtered.filter(usage => usage.semester === semesterFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'latest':
          return new Date(b.readDate).getTime() - new Date(a.readDate).getTime();
        case 'duration':
          return b.totalReadingDuration - a.totalReadingDuration;
        case 'activity':
          return new Date(b.readDate).getTime() - new Date(a.readDate).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [roleFilter, bookFilter, departmentFilter, semesterFilter, sortBy]);

  // CRUD Handlers
  const handleEditSubject = (subject: Subject) => {
    setEditingSubject(subject);
    setSubjectForm({
      name: subject.name,
      code: subject.code,
      type: subject.type,
      semester: subject.semester,
      year: subject.year,
      syllabus: [...subject.syllabus],
      referenceBooks: [...subject.referenceBooks]
    });
    setIsSubjectModalOpen(true);
  };

  const handleDeleteSubject = (subjectId: string) => {
    // Remove subject from mockAcademicSubjects array
    const subjectIndex = mockAcademicSubjects.findIndex(s => s.id === subjectId);
    if (subjectIndex !== -1) {
      mockAcademicSubjects.splice(subjectIndex, 1);
      toast({
        title: "Subject Deleted",
        description: "The subject has been successfully deleted.",
      });
    }
  };

  const handleSaveSubject = () => {
    if (!subjectForm.name || !subjectForm.code) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (editingSubject) {
      // Update existing subject
      const subjectIndex = mockAcademicSubjects.findIndex(s => s.id === editingSubject.id);
      if (subjectIndex !== -1) {
        mockAcademicSubjects[subjectIndex] = {
          ...editingSubject,
          name: subjectForm.name,
          code: subjectForm.code,
          type: subjectForm.type,
          semester: subjectForm.semester,
          year: subjectForm.year,
          syllabus: subjectForm.syllabus.filter(unit => unit.trim() !== ''),
          referenceBooks: subjectForm.referenceBooks.filter(book => book.trim() !== '')
        };
      }
    } else {
      // Add new subject
      const newSubject: Subject = {
        id: `subj_${Date.now()}`,
        name: subjectForm.name,
        code: subjectForm.code,
        type: subjectForm.type,
        semester: subjectForm.semester,
        year: subjectForm.year,
        syllabus: subjectForm.syllabus.filter(unit => unit.trim() !== ''),
        referenceBooks: subjectForm.referenceBooks.filter(book => book.trim() !== '')
      };
      mockAcademicSubjects.push(newSubject);
    }

    toast({
      title: editingSubject ? "Subject Updated" : "Subject Added",
      description: `The subject "${subjectForm.name}" has been ${editingSubject ? 'updated' : 'added'} successfully.`,
    });

    setIsSubjectModalOpen(false);
    setEditingSubject(null);
    setSubjectForm({
      name: '',
      code: '',
      type: 'Theory' as 'Theory' | 'Lab',
      semester: '',
      year: '',
      syllabus: [''],
      referenceBooks: ['']
    });
  };

  const handleEditBook = (book: LibraryBook) => {
    setEditingBook(book);
    setBookForm({
      bookId: book.bookId,
      name: book.name,
      author: book.author,
      category: book.category || '',
      totalCopies: book.totalCopies || 1,
      subjectId: book.subjectId
    });
    setIsBookModalOpen(true);
  };

  const handleDeleteBook = (bookId: string) => {
    // Remove book from mockLibraryBooks array
    const bookIndex = mockLibraryBooks.findIndex(b => b.bookId === bookId);
    if (bookIndex !== -1) {
      mockLibraryBooks.splice(bookIndex, 1);
      toast({
        title: "Book Deleted",
        description: "The book has been successfully deleted.",
      });
    }
  };

  const handleSaveBook = () => {
    if (!bookForm.name || !bookForm.author || !bookForm.bookId) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (editingBook) {
      // Update existing book
      const bookIndex = mockLibraryBooks.findIndex(b => b.bookId === editingBook.bookId);
      if (bookIndex !== -1) {
        mockLibraryBooks[bookIndex] = {
          ...editingBook,
          bookId: bookForm.bookId,
          name: bookForm.name,
          author: bookForm.author,
          category: bookForm.category,
          totalCopies: bookForm.totalCopies,
          availableCopies: bookForm.totalCopies - (editingBook.issuedCopies || 0),
          subjectId: bookForm.subjectId
        };
      }
    } else {
      // Add new book
      const newBook: LibraryBook = {
        id: `book_${Date.now()}`,
        bookId: bookForm.bookId,
        name: bookForm.name,
        author: bookForm.author,
        place: 'Shelf A1', // Default values
        rackId: 'RACK-A1-01',
        quantity: bookForm.totalCopies,
        subjectId: bookForm.subjectId,
        category: bookForm.category,
        totalCopies: bookForm.totalCopies,
        availableCopies: bookForm.totalCopies,
        issuedCopies: 0,
        status: 'Available'
      };
      mockLibraryBooks.push(newBook);
    }

    toast({
      title: editingBook ? "Book Updated" : "Book Added",
      description: `The book "${bookForm.name}" has been ${editingBook ? 'updated' : 'added'} successfully.`,
    });

    setIsBookModalOpen(false);
    setEditingBook(null);
    setBookForm({
      bookId: '',
      name: '',
      author: '',
      category: '',
      totalCopies: 1,
      subjectId: ''
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, key: string) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [key]: file }));
      toast({
        title: "File Uploaded",
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const handleStatusChange = (bookId: string, newStatus: 'Available' | 'Issued') => {
    // In a real app, this would make an API call
    toast({
      title: "Status Updated",
      description: `Book status has been changed to ${newStatus}.`,
    });
  };

  // Book details calculation
  const getBookDetails = (bookId: string): BookDetails => {
    const book = mockLibraryBooks.find(b => b.bookId === bookId);
    const bookUsages = mockBookUsage.filter(u => u.bookId === bookId);

    return {
      bookName: book?.name || '',
      author: book?.author || '',
      category: book?.category || '',
      totalReads: bookUsages.length,
      studentReadsCount: bookUsages.filter(u => u.userRole === 'Student').length,
      facultyReadsCount: bookUsages.filter(u => u.userRole === 'Faculty').length,
      readingHistory: bookUsages
    };
  };

  // User reading history calculation
  const getUserReadingHistory = (userId: string): UserReadingHistory => {
    const userUsages = mockBookUsage.filter(u => u.userId === userId);
    const user = userUsages[0];

    return {
      userId,
      userName: user?.userName || '',
      role: user?.userRole || 'Student',
      totalBooksRead: new Set(userUsages.map(u => u.bookId)).size,
      totalReadingTime: userUsages.reduce((sum, u) => sum + u.totalReadingDuration, 0),
      recentlyReadBook: userUsages.sort((a, b) => new Date(b.readDate).getTime() - new Date(a.readDate).getTime())[0]?.bookName || '',
      completeReadingHistory: userUsages
    };
  };

  if (viewMode === 'academic-all') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              onClick={handleBackToOverview}
              className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Overview
            </Button>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            All Academic Subjects
          </motion.h1>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Academic Subjects</h2>
          {(user?.role === 'admin' || user?.role === 'faculty') && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => {
                  setEditingSubject(null);
                  setSubjectForm({
                    name: '',
                    code: '',
                    type: 'Theory' as 'Theory' | 'Lab',
                    semester: '',
                    year: '',
                    syllabus: [''],
                    referenceBooks: ['']
                  });
                  setIsSubjectModalOpen(true);
                }}
                className="bg-gradient-to-r from-[#5B6CFF] to-[#6C7BFF] hover:from-[#4A5BFF] hover:to-[#5B6CFF] text-white border-0 shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Subject
              </Button>
            </motion.div>
          )}
        </div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {mockAcademicSubjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
              className="relative"
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-white">
                    <span className="text-lg">{subject.name}</span>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        subject.type === 'Theory'
                          ? 'bg-[#5B6CFF]/20 text-[#6C7BFF] border border-[#5B6CFF]/30'
                          : 'bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30'
                      }`}
                    >
                      {subject.type}
                    </motion.div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#94A3B8]">Code:</span>
                      <span className="font-medium text-[#CBD5E1]">{subject.code}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#94A3B8]">Semester:</span>
                      <span className="font-medium text-[#CBD5E1]">{subject.semester}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#94A3B8]">Year:</span>
                      <span className="font-medium text-[#CBD5E1]">{subject.year}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#94A3B8]">Syllabus Units:</span>
                      <span className="font-medium text-[#CBD5E1]">{subject.syllabus.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#94A3B8]">Reference Books:</span>
                      <span className="font-medium text-[#CBD5E1]">{subject.referenceBooks.length}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSubjectClick(subject)}
                        className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </motion.div>
                    {(user?.role === 'admin' || user?.role === 'faculty') && (
                      <>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditSubject(subject)}
                            className="border-[#22D3EE]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#22D3EE] hover:text-white"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-red-500/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-[#12182B] border-[#5B6CFF]/20">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-white">Delete Subject</AlertDialogTitle>
                                <AlertDialogDescription className="text-[#CBD5E1]">
                                  Are you sure you want to delete "{subject.name}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="border-[#5B6CFF]/30 bg-[#161C33]/50 text-[#CBD5E1] hover:bg-[#1A2033]/70">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteSubject(subject.id)}
                                  className="bg-red-600 hover:bg-red-700 text-white"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </motion.div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    );
  }

  if (viewMode === 'academic' && selectedSubject) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              onClick={handleBackToOverview}
              className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Overview
            </Button>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            {selectedSubject.name}
          </motion.h1>
        </div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {[
            { title: 'Subject Code', value: selectedSubject.code, icon: GraduationCap },
            { title: 'Type', value: selectedSubject.type, icon: BookOpen },
            { title: 'Semester & Year', value: `${selectedSubject.semester} - ${selectedSubject.year}`, icon: Calendar }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1] flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-[#5B6CFF]" />
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{item.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="space-y-6"
        >
          <motion.div variants={itemVariants} whileHover={cardHoverVariants.hover}>
            <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#22D3EE]" />
                  Syllabus Units
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedSubject.syllabus.map((unit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-[#161C33]/50 border border-[#5B6CFF]/10"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="px-2 py-1 rounded bg-[#5B6CFF]/20 text-[#6C7BFF] text-sm font-medium"
                      >
                        {index + 1}
                      </motion.div>
                      <span className="text-[#CBD5E1]">{unit}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={cardHoverVariants.hover}>
            <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#A78BFA]" />
                  Reference Books
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedSubject.referenceBooks.map((book, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-[#161C33]/50 border border-[#5B6CFF]/10"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="text-[#22D3EE]"
                      >
                        <BookOpen className="w-5 h-5" />
                      </motion.div>
                      <span className="text-[#CBD5E1]">{book}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  if (viewMode === 'library') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              onClick={handleBackToOverview}
              className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Library Overview
            </Button>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            Library Management
          </motion.h1>
        </div>

        {/* Library Overview Cards */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { title: 'Total Books', value: mockLibraryAnalytics.totalBooks, icon: BookOpen, color: '#CBD5E1' },
            { title: 'Available Books', value: mockLibraryAnalytics.availableBooks, icon: TrendingUp, color: '#10B981' },
            { title: 'Issued Books', value: mockLibraryAnalytics.issuedBooks, icon: TrendingDown, color: '#F59E0B' },
            { title: 'Total Reads', value: mockLibraryAnalytics.totalReads, icon: BarChart3, color: '#CBD5E1' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1]">{item.title}</CardTitle>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-[#5B6CFF]"
                  >
                    <item.icon className="h-5 w-5" />
                  </motion.div>
                </CardHeader>
                <CardContent>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-3xl font-bold"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { title: 'Students Using Library', value: mockLibraryAnalytics.studentsUsingLibrary, color: '#3B82F6' },
            { title: 'Faculty Using Library', value: mockLibraryAnalytics.facultyUsingLibrary, color: '#8B5CF6' },
            { title: 'Most Read Book', value: mockLibraryAnalytics.mostReadBook, color: '#CBD5E1' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" style={{ color: item.color }}>
                    {item.value}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <Tabs defaultValue="inventory" className="space-y-4">
          <TabsList>
            <TabsTrigger value="inventory">Book Inventory</TabsTrigger>
            <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="inventory" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-white">Library Inventory</h3>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => {
                    setEditingBook(null);
                    setBookForm({
                      bookId: '',
                      name: '',
                      author: '',
                      category: '',
                      totalCopies: 1,
                      subjectId: ''
                    });
                    setIsBookModalOpen(true);
                  }}
                  className="bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] hover:from-[#06B6D4] hover:to-[#0891B2] text-white border-0 shadow-lg"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Book
                </Button>
              </motion.div>
            </div>
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book ID</TableHead>
                      <TableHead>Book Name</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Total Copies</TableHead>
                      <TableHead>Available Copies</TableHead>
                      <TableHead>Issued Copies</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockLibraryBooks.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell className="font-medium">{book.bookId}</TableCell>
                        <TableCell>{book.name}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{book.category}</Badge>
                        </TableCell>
                        <TableCell>{book.totalCopies}</TableCell>
                        <TableCell className="text-green-600">{book.availableCopies}</TableCell>
                        <TableCell className="text-red-600">{book.issuedCopies}</TableCell>
                        <TableCell>
                          <Select
                            value={book.status}
                            onValueChange={(value: 'Available' | 'Issued') => handleStatusChange(book.bookId, value)}
                          >
                            <SelectTrigger className="w-24 h-8">
                              <Badge variant={book.status === 'Available' ? 'default' : 'destructive'}>
                                {book.status}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Available">Available</SelectItem>
                              <SelectItem value="Issued">Issued</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleBookClick(book)}
                                className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditBook(book)}
                                className="border-[#22D3EE]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#22D3EE] hover:text-white"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-red-500/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="bg-[#12182B] border-[#5B6CFF]/20">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle className="text-white">Delete Book</AlertDialogTitle>
                                    <AlertDialogDescription className="text-[#CBD5E1]">
                                      Are you sure you want to delete "{book.name}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className="border-[#5B6CFF]/30 bg-[#161C33]/50 text-[#CBD5E1] hover:bg-[#1A2033]/70">
                                      Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteBook(book.bookId)}
                                      className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </motion.div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Filters & Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium">Role</label>
                    <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value as 'all' | 'Student' | 'Faculty')}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="Student">Students</SelectItem>
                        <SelectItem value="Faculty">Faculty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Book</label>
                    <Select value={bookFilter} onValueChange={setBookFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Books</SelectItem>
                        {mockLibraryBooks.map(book => (
                          <SelectItem key={book.bookId} value={book.bookId}>{book.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Department</label>
                    <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Electronics">Electronics</SelectItem>
                        <SelectItem value="Mechanical">Mechanical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Sort By</label>
                    <Select value={sortBy} onValueChange={(value: string) => setSortBy(value as 'latest' | 'duration' | 'activity')}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="latest">Latest Activity</SelectItem>
                        <SelectItem value="duration">Longest Duration</SelectItem>
                        <SelectItem value="activity">Most Active</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Book Usage Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book Name</TableHead>
                      <TableHead>User Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead>End Time</TableHead>
                      <TableHead>Duration (min)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsageData.map((usage) => (
                      <TableRow key={usage.id}>
                        <TableCell className="font-medium">{usage.bookName}</TableCell>
                        <TableCell>
                          <button
                            className="text-blue-600 hover:underline"
                            onClick={() => handleUserClick(usage.userId)}
                          >
                            {usage.userName}
                          </button>
                        </TableCell>
                        <TableCell>
                          <Badge variant={usage.userRole === 'Student' ? 'default' : 'secondary'}>
                            {usage.userRole}
                          </Badge>
                        </TableCell>
                        <TableCell>{usage.department}</TableCell>
                        <TableCell>{new Date(usage.readDate).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(usage.startTime).toLocaleTimeString()}</TableCell>
                        <TableCell>{new Date(usage.endTime).toLocaleTimeString()}</TableCell>
                        <TableCell>{usage.totalReadingDuration}</TableCell>
                        <TableCell>
                          <Badge variant={usage.readingStatus === 'Completed' ? 'default' : 'outline'}>
                            {usage.readingStatus}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    );
  }

  if (viewMode === 'book-details' && selectedBook) {
    const bookDetails = getBookDetails(selectedBook.bookId);

    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              onClick={() => setViewMode('library')}
              className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Library
            </Button>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            {selectedBook.name}
          </motion.h1>
        </div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { title: 'Author', value: bookDetails.author, color: '#CBD5E1' },
            { title: 'Category', value: bookDetails.category, color: '#CBD5E1' },
            { title: 'Total Reads', value: bookDetails.totalReads, color: '#CBD5E1' },
            { title: 'Available Copies', value: selectedBook.availableCopies, color: '#10B981' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-2xl font-bold"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {[
            { title: 'Student Reads', value: bookDetails.studentReadsCount, color: '#3B82F6' },
            { title: 'Faculty Reads', value: bookDetails.facultyReadsCount, color: '#8B5CF6' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-2xl font-bold"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={cardHoverVariants.hover}
        >
          <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#22D3EE]" />
                Reading History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-[#CBD5E1]">User Name</TableHead>
                    <TableHead className="text-[#CBD5E1]">Role</TableHead>
                    <TableHead className="text-[#CBD5E1]">Date</TableHead>
                    <TableHead className="text-[#CBD5E1]">Time</TableHead>
                    <TableHead className="text-[#CBD5E1]">Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookDetails.readingHistory.map((usage, index) => (
                    <motion.tr
                      key={usage.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-[#5B6CFF]/10 hover:bg-[#161C33]/50"
                    >
                      <TableCell>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="text-[#6C7BFF] hover:text-[#5B6CFF] hover:underline transition-colors"
                          onClick={() => handleUserClick(usage.userId)}
                        >
                          {usage.userName}
                        </motion.button>
                      </TableCell>
                      <TableCell>
                        <Badge variant={usage.userRole === 'Student' ? 'default' : 'secondary'} className="bg-[#5B6CFF]/20 text-[#6C7BFF] border-[#5B6CFF]/30">
                          {usage.userRole}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-[#CBD5E1]">{new Date(usage.readDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{new Date(usage.startTime).toLocaleTimeString()}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{usage.totalReadingDuration} min</TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    );
  }

  if (viewMode === 'user-history' && selectedUser) {
    const userHistory = getUserReadingHistory(selectedUser);

    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              onClick={() => setViewMode('library')}
              className="border-[#5B6CFF]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#CBD5E1] hover:text-white backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Library
            </Button>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            {userHistory.userName}'s Reading History
          </motion.h1>
        </div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { title: 'Total Books Read', value: userHistory.totalBooksRead, color: '#CBD5E1' },
            { title: 'Total Reading Time', value: `${userHistory.totalReadingTime} min`, color: '#CBD5E1' },
            { title: 'Role', value: userHistory.role, color: userHistory.role === 'Student' ? '#3B82F6' : '#8B5CF6' },
            { title: 'Recently Read', value: userHistory.recentlyReadBook, color: '#CBD5E1' }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
            >
              <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-[#CBD5E1]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-2xl font-bold"
                    style={{ color: item.color }}
                  >
                    {item.title === 'Role' ? (
                      <Badge variant={userHistory.role === 'Student' ? 'default' : 'secondary'} className="bg-[#5B6CFF]/20 text-[#6C7BFF] border-[#5B6CFF]/30">
                        {item.value}
                      </Badge>
                    ) : (
                      item.value
                    )}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={cardHoverVariants.hover}
        >
          <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#22D3EE]" />
                Complete Reading History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-[#CBD5E1]">Book Name</TableHead>
                    <TableHead className="text-[#CBD5E1]">Date</TableHead>
                    <TableHead className="text-[#CBD5E1]">Start Time</TableHead>
                    <TableHead className="text-[#CBD5E1]">End Time</TableHead>
                    <TableHead className="text-[#CBD5E1]">Duration</TableHead>
                    <TableHead className="text-[#CBD5E1]">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userHistory.completeReadingHistory.map((usage, index) => (
                    <motion.tr
                      key={usage.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-[#5B6CFF]/10 hover:bg-[#161C33]/50"
                    >
                      <TableCell className="font-medium text-[#CBD5E1]">{usage.bookName}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{new Date(usage.readDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{new Date(usage.startTime).toLocaleTimeString()}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{new Date(usage.endTime).toLocaleTimeString()}</TableCell>
                      <TableCell className="text-[#CBD5E1]">{usage.totalReadingDuration} min</TableCell>
                      <TableCell>
                        <Badge variant={usage.readingStatus === 'Completed' ? 'default' : 'outline'} className="bg-[#5B6CFF]/20 text-[#6C7BFF] border-[#5B6CFF]/30">
                          {usage.readingStatus}
                        </Badge>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    );
  }

  // Overview Mode
  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
        style={{ background: 'linear-gradient(135deg, #0B0F1A 0%, #0E1325 100%)', minHeight: '100vh', padding: '2rem' }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Academics & Library Intelligence</h1>
          <p className="text-[#CBD5E1] text-lg">Comprehensive academic and library management dashboard</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Academic Subjects Section */}
          <motion.div
            variants={itemVariants}
            whileHover={cardHoverVariants.hover}
            className="cursor-pointer"
            onClick={handleViewAllSubjects}
          >
            <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl h-full">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-white">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="p-2 rounded-lg bg-[#5B6CFF]/20"
                  >
                    <GraduationCap className="w-6 h-6 text-[#6C7BFF]" />
                  </motion.div>
                  <span className="text-xl">Academic Subjects</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#CBD5E1] mb-6 leading-relaxed">
                  View syllabus data and reference books for all subjects.
                  No library usage data is shown here.
                </p>
                <div className="space-y-3 mb-6">
                  {mockAcademicSubjects.slice(0, 3).map((subject, index) => (
                    <motion.div
                      key={subject.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 border border-[#5B6CFF]/10 rounded-xl bg-[#161C33]/50 hover:bg-[#161C33]/70 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 cursor-pointer" onClick={() => handleSubjectClick(subject)}>
                          <h4 className="font-semibold text-white">{subject.name}</h4>
                          <p className="text-sm text-[#94A3B8]">{subject.code} - {subject.type}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              subject.type === 'Theory'
                                ? 'bg-[#5B6CFF]/20 text-[#6C7BFF] border border-[#5B6CFF]/30'
                                : 'bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30'
                            }`}
                          >
                            {subject.semester}
                          </motion.div>
                          {(user?.role === 'admin' || user?.role === 'faculty') && (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditSubject(subject);
                                }}
                                className="border-[#22D3EE]/30 bg-[#12182B]/50 hover:bg-[#161C33]/70 text-[#22D3EE] hover:text-white h-8 w-8 p-0"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className="w-full bg-gradient-to-r from-[#5B6CFF] to-[#6C7BFF] hover:from-[#4A5BFF] hover:to-[#5B6CFF] text-white border-0 shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewAllSubjects();
                    }}
                  >
                    View All Subjects
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Library Books Section */}
          <motion.div
            variants={itemVariants}
            whileHover={cardHoverVariants.hover}
            className="cursor-pointer"
            onClick={handleLibraryClick}
          >
            <Card className="bg-gradient-to-br from-[#12182B] to-[#161C33] border-[#5B6CFF]/20 backdrop-blur-sm shadow-xl h-full">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-white">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="p-2 rounded-lg bg-[#22D3EE]/20"
                  >
                    <BookOpen className="w-6 h-6 text-[#22D3EE]" />
                  </motion.div>
                  <span className="text-xl">Library Books</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#CBD5E1] mb-6 leading-relaxed">
                  View library inventory, usage analytics, and reading patterns.
                  No syllabus data is shown here.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    className="text-center p-4 rounded-xl bg-[#161C33]/50 border border-[#5B6CFF]/10"
                  >
                    <div className="text-3xl font-bold text-[#6C7BFF] mb-1">{mockLibraryAnalytics.totalBooks}</div>
                    <div className="text-sm text-[#94A3B8]">Total Books</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                    className="text-center p-4 rounded-xl bg-[#161C33]/50 border border-[#5B6CFF]/10"
                  >
                    <div className="text-3xl font-bold text-[#10B981] mb-1">{mockLibraryAnalytics.totalReads}</div>
                    <div className="text-sm text-[#94A3B8]">Total Reads</div>
                  </motion.div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[#161C33]/50 border border-[#5B6CFF]/10">
                    <span className="text-[#CBD5E1]">Students Active:</span>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-full bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30 text-sm font-medium"
                    >
                      {mockLibraryAnalytics.studentsUsingLibrary}
                    </motion.div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[#161C33]/50 border border-[#5B6CFF]/10">
                    <span className="text-[#CBD5E1]">Faculty Active:</span>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-full bg-[#A78BFA]/20 text-[#A78BFA] border border-[#A78BFA]/30 text-sm font-medium"
                    >
                      {mockLibraryAnalytics.facultyUsingLibrary}
                    </motion.div>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className="w-full bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] hover:from-[#06B6D4] hover:to-[#0891B2] text-white border-0 shadow-lg"
                    onClick={handleLibraryClick}
                  >
                    Access Library Dashboard
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subject Modal */}
      <Dialog open={isSubjectModalOpen} onOpenChange={setIsSubjectModalOpen}>
        <DialogContent className="bg-[#12182B] border-[#5B6CFF]/20 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingSubject ? 'Edit Subject' : 'Add New Subject'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="subject-name" className="text-[#CBD5E1]">Subject Name</Label>
                <Input
                  id="subject-name"
                  value={subjectForm.name}
                  onChange={(e) => setSubjectForm(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter subject name"
                />
              </div>
              <div>
                <Label htmlFor="subject-code" className="text-[#CBD5E1]">Subject Code</Label>
                <Input
                  id="subject-code"
                  value={subjectForm.code}
                  onChange={(e) => setSubjectForm(prev => ({ ...prev, code: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter subject code"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="subject-type" className="text-[#CBD5E1]">Type</Label>
                <Select value={subjectForm.type} onValueChange={(value: 'Theory' | 'Lab') => setSubjectForm(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger className="bg-[#161C33] border-[#5B6CFF]/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Theory">Theory</SelectItem>
                    <SelectItem value="Lab">Lab</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="subject-semester" className="text-[#CBD5E1]">Semester</Label>
                <Input
                  id="subject-semester"
                  value={subjectForm.semester}
                  onChange={(e) => setSubjectForm(prev => ({ ...prev, semester: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="e.g., 3rd Semester"
                />
              </div>
              <div>
                <Label htmlFor="subject-year" className="text-[#CBD5E1]">Year</Label>
                <Input
                  id="subject-year"
                  value={subjectForm.year}
                  onChange={(e) => setSubjectForm(prev => ({ ...prev, year: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="e.g., 2nd Year"
                />
              </div>
            </div>
            <div>
              <Label className="text-[#CBD5E1]">Syllabus Units</Label>
              {subjectForm.syllabus.map((unit, index) => (
                <div key={index} className="flex gap-2 mt-2">
                  <Input
                    value={unit}
                    onChange={(e) => {
                      const newSyllabus = [...subjectForm.syllabus];
                      newSyllabus[index] = e.target.value;
                      setSubjectForm(prev => ({ ...prev, syllabus: newSyllabus }));
                    }}
                    className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                    placeholder={`Unit ${index + 1}`}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newSyllabus = subjectForm.syllabus.filter((_, i) => i !== index);
                      setSubjectForm(prev => ({ ...prev, syllabus: newSyllabus }));
                    }}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSubjectForm(prev => ({ ...prev, syllabus: [...prev.syllabus, ''] }))}
                className="mt-2 border-[#5B6CFF]/30 text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Unit
              </Button>
            </div>
            <div>
              <Label className="text-[#CBD5E1]">Reference Books</Label>
              {subjectForm.referenceBooks.map((book, index) => (
                <div key={index} className="flex gap-2 mt-2">
                  <Input
                    value={book}
                    onChange={(e) => {
                      const newBooks = [...subjectForm.referenceBooks];
                      newBooks[index] = e.target.value;
                      setSubjectForm(prev => ({ ...prev, referenceBooks: newBooks }));
                    }}
                    className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                    placeholder={`Reference Book ${index + 1}`}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newBooks = subjectForm.referenceBooks.filter((_, i) => i !== index);
                      setSubjectForm(prev => ({ ...prev, referenceBooks: newBooks }));
                    }}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSubjectForm(prev => ({ ...prev, referenceBooks: [...prev.referenceBooks, ''] }))}
                className="mt-2 border-[#5B6CFF]/30 text-[#6C7BFF] hover:bg-[#5B6CFF]/10"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Book
              </Button>
            </div>
            <div>
              <Label htmlFor="file-upload" className="text-[#CBD5E1]">Upload Materials</Label>
              <Input
                id="file-upload"
                type="file"
                onChange={(e) => handleFileUpload(e, 'subject')}
                className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                multiple
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsSubjectModalOpen(false)}
              className="border-[#5B6CFF]/30 bg-[#161C33]/50 text-[#CBD5E1] hover:bg-[#1A2033]/70"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveSubject}
              className="bg-gradient-to-r from-[#5B6CFF] to-[#6C7BFF] hover:from-[#4A5BFF] hover:to-[#5B6CFF] text-white border-0 shadow-lg"
            >
              {editingSubject ? 'Update Subject' : 'Add Subject'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Book Modal */}
      <Dialog open={isBookModalOpen} onOpenChange={setIsBookModalOpen}>
        <DialogContent className="bg-[#12182B] border-[#5B6CFF]/20 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="book-id" className="text-[#CBD5E1]">Book ID</Label>
                <Input
                  id="book-id"
                  value={bookForm.bookId}
                  onChange={(e) => setBookForm(prev => ({ ...prev, bookId: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter book ID"
                />
              </div>
              <div>
                <Label htmlFor="book-name" className="text-[#CBD5E1]">Book Name</Label>
                <Input
                  id="book-name"
                  value={bookForm.name}
                  onChange={(e) => setBookForm(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter book name"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="book-author" className="text-[#CBD5E1]">Author</Label>
                <Input
                  id="book-author"
                  value={bookForm.author}
                  onChange={(e) => setBookForm(prev => ({ ...prev, author: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter author name"
                />
              </div>
              <div>
                <Label htmlFor="book-category" className="text-[#CBD5E1]">Category</Label>
                <Input
                  id="book-category"
                  value={bookForm.category}
                  onChange={(e) => setBookForm(prev => ({ ...prev, category: e.target.value }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  placeholder="Enter category"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="total-copies" className="text-[#CBD5E1]">Total Copies</Label>
                <Input
                  id="total-copies"
                  type="number"
                  value={bookForm.totalCopies}
                  onChange={(e) => setBookForm(prev => ({ ...prev, totalCopies: parseInt(e.target.value) || 1 }))}
                  className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor="subject-id" className="text-[#CBD5E1]">Subject ID</Label>
                <Select value={bookForm.subjectId} onValueChange={(value) => setBookForm(prev => ({ ...prev, subjectId: value }))}>
                  <SelectTrigger className="bg-[#161C33] border-[#5B6CFF]/30 text-white">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockAcademicSubjects.map(subject => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name} ({subject.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="book-file-upload" className="text-[#CBD5E1]">Upload Book Files</Label>
              <Input
                id="book-file-upload"
                type="file"
                onChange={(e) => handleFileUpload(e, 'book')}
                className="bg-[#161C33] border-[#5B6CFF]/30 text-white"
                multiple
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsBookModalOpen(false)}
              className="border-[#5B6CFF]/30 bg-[#161C33]/50 text-[#CBD5E1] hover:bg-[#1A2033]/70"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveBook}
              className="bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] hover:from-[#06B6D4] hover:to-[#0891B2] text-white border-0 shadow-lg"
            >
              {editingBook ? 'Update Book' : 'Add Book'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AcademicsLibraryPage;
