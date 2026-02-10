import { dashboardStatsData, getWeeklyAttendanceData, getMonthlyTrend, getDepartmentStats } from './dashboardStatsData';
import { attendanceData } from './attendanceData';
import { calendarEventsData } from './calendarEventsData';
import { mockSessions, mockUsers, mockStudentDetails, mockStudentFees, mockFeeSummary, mockPaymentTransactions, mockAcademicSubjects, mockLibraryBooks, mockLibraryAnalytics } from './mockData';
import { messagesData } from './messagesData';
import { medicalKnowledgeBase } from './medicalKnowledgeBase';

export const getAIResponse = (query: string, userRole: string): string => {
  const lowerQuery = query.toLowerCase();

  // Dashboard queries - Comprehensive overview with statistics and features
  if (lowerQuery.includes('dashboard') || lowerQuery.includes('overview') || lowerQuery.includes('home')) {
    if (lowerQuery.includes('stats') || lowerQuery.includes('statistics') || lowerQuery.includes('numbers') || lowerQuery.includes('data')) {
      return `## Dashboard Statistics Overview

**Current System Metrics:**
- Total Students: ${dashboardStatsData.totalStudents}
- Total Sessions: ${dashboardStatsData.totalSessions}
- Average Attendance: ${dashboardStatsData.averageAttendance}%
- Active Sessions: ${dashboardStatsData.activeSessions}

**Weekly Attendance Trend:**
${getWeeklyAttendanceData().map(d => `- ${d.day}: ${d.attendance}%`).join('\n')}

**Department Performance:**
${getDepartmentStats().map(d => `- ${d.name}: ${d.attendance}% (${d.students} students)`).join('\n')}

**Quick Actions Available:**
- Generate QR codes for new sessions
- View attendance analytics
- Access fee management
- Check calendar events
- Review system reports`;
    }

    if (lowerQuery.includes('features') || lowerQuery.includes('what can i do') || lowerQuery.includes('capabilities')) {
      return `## Dashboard Features & Capabilities

**Core Functionality:**
- **QR Code Generation:** ${mockSessions.filter(s => s.isActive).length} active sessions currently running
- **Fee Management:** ₹${mockFeeSummary.totalCollected.toLocaleString()} total collected, ₹${mockFeeSummary.totalPending.toLocaleString()} pending
- **Calendar Integration:** ${calendarEventsData.length} total events scheduled
- **Contact Management:** ${mockUsers.length} total system users

**Navigation Options:**
- Click any feature card for direct access
- Sidebar navigation for all modules
- Quick actions for common tasks
- Real-time status updates

**Available Modules:**
- Generate QR, Sessions, Attendance tracking
- Fee Management, Academic resources
- Reports & Analytics, Messaging system
- Calendar events, Contact directory`;
    }

    if (lowerQuery.includes('actions') || lowerQuery.includes('quick actions') || lowerQuery.includes('shortcuts')) {
      return `## Quick Actions & Shortcuts

**Immediate Actions:**
- Generate new QR code for attendance session
- View today's attendance summary
- Check pending fee payments
- Access upcoming calendar events
- Review unread messages

**Navigation Shortcuts:**
- Direct links to all major modules
- One-click access to frequently used features
- Status indicators for active sessions
- Real-time notification alerts

**System Status:**
- Active QR sessions: ${dashboardStatsData.activeSessions}
- Pending fee collections: ₹${mockFeeSummary.totalPending.toLocaleString()}
- Unread messages: ${messagesData.filter(m => !m.read).length}
- Upcoming events: ${calendarEventsData.filter(e => new Date(e.start) > new Date()).length}`;
    }

    // Default dashboard overview
    return `## AttendIQ Dashboard Overview

**System Summary:**
- **Students:** ${dashboardStatsData.totalStudents} enrolled
- **Sessions:** ${dashboardStatsData.totalSessions} total, ${dashboardStatsData.activeSessions} active
- **Attendance Rate:** ${dashboardStatsData.averageAttendance}% average
- **Financial Status:** ₹${mockFeeSummary.totalCollected.toLocaleString()} collected

**Key Features:**
- QR code-based attendance system
- Comprehensive fee management
- Integrated calendar and scheduling
- Contact and communication tools
- Detailed analytics and reporting

**Quick Access:**
- Generate QR codes for sessions
- Monitor attendance in real-time
- Manage fees and payments
- View calendar events
- Access system reports

Navigate using the sidebar or ask me about any specific feature for detailed information.`;
  }

  // Generate AI queries - AI assistance capabilities
  if (lowerQuery.includes('generate ai') || lowerQuery.includes('ai generation') || lowerQuery.includes('ai features') || lowerQuery.includes('what can ai do')) {
    return `## Generate AI Capabilities

**What the AI Can Do:**
- Provide instant access to all AttendIQ system data and features
- Answer questions about dashboard statistics, attendance, fees, and academics
- Generate structured responses with clear headings and bullet points
- Support all sidebar modules: Dashboard, Sessions, Attendance, Fee Management, Academics & Library, Reports, Messages, Calendar, Contacts, Settings, Medical Support

**Supported Modules:**
- **Dashboard:** Statistics, features, quick actions, and system overview
- **Sessions:** Active, upcoming, completed sessions and scheduling
- **Attendance:** Student records, session-wise data, and performance analytics
- **Fee Management:** Payment tracking, pending dues, and transaction history
- **Academics & Library:** Subjects, syllabus, and library resources
- **Reports:** Analytics, insights, and performance summaries
- **Messages:** Communication system and message management
- **Calendar:** Events, schedules, and academic planning
- **Contacts:** User directory and contact information
- **Settings:** System configuration and preferences
- **Medical Support:** Basic health information and guidance

**How to Ask Questions Effectively:**
- Be specific about the module or feature you're interested in
- Use clear, concise language for better responses
- Ask about specific data points or summaries
- Include relevant context like dates, departments, or student IDs

**AI Features:**
- Natural language processing for user queries
- Real-time data access from system databases
- Structured response formatting
- Professional and helpful tone
- Comprehensive system knowledge`;
  }

  // Medical Support queries - Detailed health information
  if (lowerQuery.includes('medical') || lowerQuery.includes('health') || lowerQuery.includes('fever') || lowerQuery.includes('headache') || lowerQuery.includes('pain') || lowerQuery.includes('sick') || lowerQuery.includes('illness') || lowerQuery.includes('cold') || lowerQuery.includes('cough') || lowerQuery.includes('throat') || lowerQuery.includes('fatigue') || lowerQuery.includes('stomach') || lowerQuery.includes('nausea') || lowerQuery.includes('dizziness') || lowerQuery.includes('dehydration')) {
    if (lowerQuery.includes('fever') || lowerQuery.includes('temperature')) {
      return `## Fever

**Overview:**
- Fever is an increase in body temperature, usually indicating the body is fighting an infection.

**Common Symptoms:**
- High body temperature
- Chills or shivering
- Sweating
- Headache
- Muscle pain
- Fatigue

**Possible Causes:**
- Viral or bacterial infections
- Seasonal flu
- Dehydration
- Immune response

**Related Solutions / Care Tips:**
- Take adequate rest
- Drink plenty of water and fluids
- Keep the body cool with light clothing
- Maintain a comfortable room temperature

**When to Seek Medical Help:**
- Fever lasts more than 2–3 days
- Very high temperature
- Confusion or difficulty breathing`;
    }

    if (lowerQuery.includes('headache') || lowerQuery.includes('migraine')) {
      return `## Headache

**Overview:**
- Headache is pain or discomfort in the head, scalp, or neck region.

**Common Symptoms:**
- Dull or sharp pain
- Pressure around forehead or temples
- Sensitivity to light or sound

**Possible Causes:**
- Stress or anxiety
- Lack of sleep
- Dehydration
- Long screen usage

**Related Solutions / Care Tips:**
- Rest in a quiet and dark place
- Reduce screen time
- Drink sufficient water
- Gentle neck and shoulder stretches

**When to Seek Medical Help:**
- Severe or sudden headache
- Headache with fever or vomiting
- Headache after head injury`;
    }

    if (lowerQuery.includes('cold') || lowerQuery.includes('cough') || lowerQuery.includes('throat')) {
      return `## Cold & Cough

**Overview:**
- Cold and cough are common respiratory conditions, usually caused by viruses.

**Common Symptoms:**
- Runny or blocked nose
- Sneezing
- Throat irritation
- Mild fever

**Related Solutions / Care Tips:**
- Warm fluids like water or soups
- Adequate rest
- Avoid cold air and dust
- Maintain personal hygiene

**When to Seek Medical Help:**
- Persistent cough
- Chest pain
- Breathing difficulty`;
    }

    if (lowerQuery.includes('pain') || lowerQuery.includes('ache') || lowerQuery.includes('hurt') || lowerQuery.includes('body pain') || lowerQuery.includes('fatigue')) {
      return `## Body Pain & Fatigue

**Overview:**
- Body pain and fatigue can result from physical exertion, illness, or stress.

**Common Symptoms:**
- Muscle soreness
- Joint pain
- Low energy

**Related Solutions / Care Tips:**
- Proper rest and sleep
- Light stretching exercises
- Balanced meals
- Stay hydrated

**When to Seek Medical Help:**
- Pain lasting many days
- Swelling or redness
- Extreme weakness`;
    }

    if (lowerQuery.includes('stomach') || lowerQuery.includes('nausea') || lowerQuery.includes('ache')) {
      return `## Stomach Ache & Nausea

**Overview:**
- Digestive discomfort can occur due to food-related issues, stress, or infection.

**Common Symptoms:**
- Abdominal pain
- Nausea or vomiting
- Loss of appetite

**Related Solutions / Care Tips:**
- Eat light and simple foods
- Avoid spicy or oily meals
- Drink fluids in small amounts

**When to Seek Medical Help:**
- Severe stomach pain
- Persistent vomiting
- Blood in stool`;
    }

    if (lowerQuery.includes('dizziness') || lowerQuery.includes('dehydration')) {
      return `## Dizziness & Dehydration

**Overview:**
- Dizziness can be caused by dehydration, low blood pressure, or inner ear issues.

**Common Symptoms:**
- Feeling lightheaded
- Loss of balance
- Dry mouth (for dehydration)
- Reduced urine output

**Related Solutions / Care Tips:**
- Stay hydrated with water or electrolyte drinks
- Avoid sudden movements
- Rest in a comfortable position
- Eat regular, balanced meals

**When to Seek Medical Help:**
- Persistent dizziness
- Fainting episodes
- Severe dehydration symptoms`;
    }

    // Default medical support overview
    return `## Medical Support Information

**Available Health Guidance:**
- Basic information about common symptoms (fever, headache, cold & cough, body pain & fatigue, stomach ache & nausea, dizziness, dehydration)
- General wellness and self-care tips
- When to seek professional medical help
- Preventive health measures

**Important Disclaimers:**
- This provides general health information only
- Not a substitute for professional medical advice
- No prescriptions or diagnoses are provided
- Always consult qualified healthcare professionals

**Emergency Situations:**
- Call emergency services for life-threatening conditions
- Seek immediate medical attention for severe symptoms
- Do not delay professional care for serious health concerns

**Wellness Support:**
- Stay hydrated and maintain healthy nutrition
- Get adequate rest and exercise
- Practice stress management techniques
- Follow up with healthcare providers regularly

**Note:** For medical emergencies or specific health concerns, please contact qualified healthcare professionals immediately.`;
  }

  // Sessions queries - Detailed session management information
  if (lowerQuery.includes('sessions') || lowerQuery.includes('session') || lowerQuery.includes('classes') || lowerQuery.includes('lectures')) {
    if (lowerQuery.includes('active') || lowerQuery.includes('current') || lowerQuery.includes('running') || lowerQuery.includes('live')) {
      const activeSessions = mockSessions.filter(s => s.isActive);
      return `## Active Sessions

**Current Status:**
- **Active Sessions:** ${activeSessions.length} running
- **Total Sessions Today:** ${mockSessions.filter(s => {
        const sessionDate = new Date(s.startTime);
        const today = new Date();
        return sessionDate.toDateString() === today.toDateString();
      }).length}

**Active Session Details:**
${activeSessions.map(s => `- **${s.name}**\n  - Faculty: ${s.facultyName}\n  - Department: ${s.department}\n  - Time: ${new Date(s.startTime).toLocaleTimeString()} - ${new Date(s.endTime).toLocaleTimeString()}\n  - QR Code: ${s.qrCode}`).join('\n')}

**Session Management:**
- All active codes are valid for attendance marking
- Real-time attendance tracking enabled
- Automatic expiration at session end times
- Department-wise activity monitoring`;
    }

    if (lowerQuery.includes('upcoming') || lowerQuery.includes('future') || lowerQuery.includes('scheduled')) {
      const upcomingSessions = mockSessions.filter(s => !s.isActive && new Date(s.startTime) > new Date());
      return `## Upcoming Sessions

**Scheduled Sessions:**
- **Total Upcoming:** ${upcomingSessions.length} sessions
- **Next 5 Sessions:** Listed below

**Upcoming Session Details:**
${upcomingSessions.slice(0, 5).map(s => `- **${s.name}**\n  - Faculty: ${s.facultyName}\n  - Department: ${s.department}\n  - Date: ${new Date(s.startTime).toLocaleDateString()}\n  - Time: ${new Date(s.startTime).toLocaleTimeString()} - ${new Date(s.endTime).toLocaleTimeString()}`).join('\n')}

**Session Preparation:**
- QR codes will be generated automatically
- Faculty can modify session details before start time
- Students will receive notifications for active sessions
- Attendance tracking begins at session start`;
    }

    if (lowerQuery.includes('completed') || lowerQuery.includes('past') || lowerQuery.includes('ended') || lowerQuery.includes('history')) {
      const completedSessions = mockSessions.filter(s => !s.isActive);
      return `## Completed Sessions

**Session History:**
- **Total Completed:** ${completedSessions.length} sessions
- **Recent Sessions:** Last 5 completed sessions shown

**Recent Completed Sessions:**
${completedSessions.slice(0, 5).map(s => `- **${s.name}**\n  - Faculty: ${s.facultyName}\n  - Department: ${s.department}\n  - Completed: ${new Date(s.endTime).toLocaleDateString()}\n  - Duration: ${Math.round((new Date(s.endTime).getTime() - new Date(s.startTime).getTime()) / (1000 * 60 * 60))} hours`).join('\n')}

**Historical Data:**
- All past sessions archived
- Attendance records maintained
- Analytics data preserved
- Available for reporting and analysis`;
    }

    if (lowerQuery.includes('today') || lowerQuery.includes('todays') || lowerQuery.includes('daily')) {
      const today = new Date();
      const todaySessions = mockSessions.filter(s => {
        const sessionDate = new Date(s.startTime);
        return sessionDate.toDateString() === today.toDateString();
      });
      return `## Today's Sessions

**Daily Schedule:**
- **Sessions Today:** ${todaySessions.length} total
- **Active Now:** ${todaySessions.filter(s => s.isActive).length} running
- **Completed Today:** ${todaySessions.filter(s => !s.isActive).length} finished

**Today's Sessions:**
${todaySessions.length > 0 ? todaySessions.map(s => `- **${s.name}**\n  - Faculty: ${s.facultyName}\n  - Department: ${s.department}\n  - Time: ${new Date(s.startTime).toLocaleTimeString()} - ${new Date(s.endTime).toLocaleTimeString()}\n  - Status: ${s.isActive ? 'Active' : 'Completed'}`).join('\n') : 'No QR sessions scheduled for today'}

**Daily Statistics:**
- Total scheduled sessions: ${todaySessions.length}
- Average session duration: ${todaySessions.length > 0 ? Math.round(todaySessions.reduce((acc, s) => acc + (new Date(s.endTime).getTime() - new Date(s.startTime).getTime()), 0) / todaySessions.length / (1000 * 60 * 60)) : 0} hours
- Active departments: ${[...new Set(todaySessions.map(s => s.department))].join(', ') || 'None'}`;
    }

    // Default sessions overview
    return `## Sessions Overview

**Session Statistics:**
- **Total Sessions:** ${mockSessions.length}
- **Active Sessions:** ${mockSessions.filter(s => s.isActive).length}
- **Completed Sessions:** ${mockSessions.filter(s => !s.isActive).length}
- **Upcoming Sessions:** ${mockSessions.filter(s => !s.isActive && new Date(s.startTime) > new Date()).length}

**Department Distribution:**
${[...new Set(mockSessions.map(s => s.department))].map(dept => {
  const deptSessions = mockSessions.filter(s => s.department === dept);
  return `- **${dept}:** ${deptSessions.length} sessions (${deptSessions.filter(s => s.isActive).length} active)`;
}).join('\n')}

**Session Management Features:**
- Real-time QR code generation
- Automatic session timing
- Attendance tracking integration
- Faculty session control
- Department-wise organization`;
  }

  // Attendance dataset - Complete and final
  const attendanceDataset = [
    {
      name: 'Pranavi Sai',
      rollNumber: '24B61A4524',
      department: 'Computer Science',
      attendancePercentage: 92,
      sessionsPresent: 41,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Narendra',
      rollNumber: '25B65A4505',
      department: 'Computer Science',
      attendancePercentage: 88,
      sessionsPresent: 40,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Sidhartha',
      rollNumber: '25B65A4502',
      department: 'Computer Science',
      attendancePercentage: 85,
      sessionsPresent: 38,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Manasa',
      rollNumber: '24B61A4506',
      department: 'Computer Science',
      attendancePercentage: 95,
      sessionsPresent: 43,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Ganesh',
      rollNumber: '24B61A4534',
      department: 'Computer Science',
      attendancePercentage: 78,
      sessionsPresent: 35,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Chandra Sekhar',
      rollNumber: '25B65A4501',
      department: 'Computer Science',
      attendancePercentage: 82,
      sessionsPresent: 37,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Venkat',
      rollNumber: '24B61A4529',
      department: 'Electronics',
      attendancePercentage: 89,
      sessionsPresent: 40,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Srinivas',
      rollNumber: '24B61A4530',
      department: 'Mechanical',
      attendancePercentage: 85,
      sessionsPresent: 38,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    },
    {
      name: 'Ravi',
      rollNumber: '24B61A4531',
      department: 'Civil Engineering',
      attendancePercentage: 90,
      sessionsPresent: 41,
      totalSessions: 45,
      lastAttendanceDate: '10/02/2026'
    }
  ];

  // Attendance queries - Using only the provided dataset
  if (lowerQuery.includes('attendance') || lowerQuery.includes('attend') || lowerQuery.includes('present') || lowerQuery.includes('absent')) {
    // Check for specific student queries
    const studentNames = attendanceDataset.map(s => s.name.toLowerCase());
    const rollNumbers = attendanceDataset.map(s => s.rollNumber.toLowerCase());

    const queryWords = lowerQuery.split(' ');
    const foundStudent = attendanceDataset.find(s =>
      queryWords.some(word =>
        s.name.toLowerCase().includes(word.toLowerCase()) ||
        s.rollNumber.toLowerCase().includes(word.toLowerCase())
      )
    );

    if (foundStudent) {
      return `Student Name: ${foundStudent.name}
• Roll Number: ${foundStudent.rollNumber}
• Department: ${foundStudent.department}
• Attendance Percentage: ${foundStudent.attendancePercentage}%
• Sessions Present: ${foundStudent.sessionsPresent} / ${foundStudent.totalSessions}
• Last Attendance Date: ${foundStudent.lastAttendanceDate}`;
    }

    // Check if query mentions a student name or roll number not in dataset
    const mentionedName = queryWords.find(word => studentNames.includes(word.toLowerCase()));
    const mentionedRoll = queryWords.find(word => rollNumbers.includes(word.toLowerCase()));

    if (mentionedName || mentionedRoll) {
      return "No attendance record found for the requested student.";
    }

    // General attendance overview
    return `Last Updated: 10/02/2026
• Total Sessions Conducted: 45

Student Attendance Records:
• Pranavi Sai - Roll Number: 24B61A4524 - Department: Computer Science - Attendance Percentage: 92% - Sessions Present: 41 / 45 - Last Attendance Date: 10/02/2026
• Narendra - Roll Number: 25B65A4505 - Department: Computer Science - Attendance Percentage: 88% - Sessions Present: 40 / 45 - Last Attendance Date: 10/02/2026
• Sidhartha - Roll Number: 25B65A4502 - Department: Computer Science - Attendance Percentage: 85% - Sessions Present: 38 / 45 - Last Attendance Date: 10/02/2026
• Manasa - Roll Number: 24B61A4506 - Department: Computer Science - Attendance Percentage: 95% - Sessions Present: 43 / 45 - Last Attendance Date: 10/02/2026
• Ganesh - Roll Number: 24B61A4534 - Department: Computer Science - Attendance Percentage: 78% - Sessions Present: 35 / 45 - Last Attendance Date: 10/02/2026
• Chandra Sekhar - Roll Number: 25B65A4501 - Department: Computer Science - Attendance Percentage: 82% - Sessions Present: 37 / 45 - Last Attendance Date: 10/02/2026
• Venkat - Roll Number: 24B61A4529 - Department: Electronics - Attendance Percentage: 89% - Sessions Present: 40 / 45 - Last Attendance Date: 10/02/2026
• Srinivas - Roll Number: 24B61A4530 - Department: Mechanical - Attendance Percentage: 85% - Sessions Present: 38 / 45 - Last Attendance Date: 10/02/2026
• Ravi - Roll Number: 24B61A4531 - Department: Civil Engineering - Attendance Percentage: 90% - Sessions Present: 41 / 45 - Last Attendance Date: 10/02/2026

Attendance Status Definitions:
• Present → Student attended the session successfully
• Absent → Student missed the session
• Late → Student arrived after session start time
• Excused → Approved absence by authority

Attendance System Features:
• Real-time attendance marking
• QR code-based verification
• Proxy attendance detection
• Manual correction by Admin`;
  }

  // Fee Management queries - Detailed financial tracking
  if (lowerQuery.includes('fee') || lowerQuery.includes('fees') || lowerQuery.includes('payment') || lowerQuery.includes('financial') || lowerQuery.includes('money')) {
    if (lowerQuery.includes('pending') || lowerQuery.includes('due') || lowerQuery.includes('outstanding')) {
      const pendingFees = mockStudentFees.filter(f => f.pendingBalance > 0);
      return `## Pending Fee Details

**Outstanding Payments:**
- **Students with Pending Fees:** ${pendingFees.length}
- **Total Pending Amount:** ₹${mockFeeSummary.totalPending.toLocaleString()}

**Pending Fee Breakdown:**
${pendingFees.map(f => `- **Student ID: ${f.studentId}**\n  - Total Fee: ₹${f.totalFee.toLocaleString()}\n  - Paid: ₹${f.amountPaid.toLocaleString()}\n  - Pending: ₹${f.pendingBalance.toLocaleString()}`).join('\n')}

**Payment Methods Available:**
- UPI (GPay, PhonePe)
- Bank Transfer
- Cash Payment
- Online Banking

**Due Date Information:**
- Fees are typically due at the beginning of each semester
- Late payment penalties may apply
- Contact administration for payment extensions`;
    }

    if (lowerQuery.includes('paid') || lowerQuery.includes('completed') || lowerQuery.includes('cleared')) {
      const paidFees = mockStudentFees.filter(f => f.pendingBalance === 0);
      return `## Completed Fee Payments

**Fully Paid Students:**
- **Students with Cleared Fees:** ${paidFees.length}
- **Total Amount Collected:** ₹${mockFeeSummary.totalCollected.toLocaleString()}

**Payment History:**
${paidFees.map(f => `- **Student ID: ${f.studentId}**\n  - Total Fee: ₹${f.totalFee.toLocaleString()}\n  - Amount Paid: ₹${f.amountPaid.toLocaleString()}\n  - Last Payment: ${f.lastPaymentDate ? f.lastPaymentDate.toLocaleDateString() : 'N/A'}`).join('\n')}

**Payment Verification:**
- All payments are verified by administrators
- Transaction receipts are maintained
- Payment history is auditable`;
    }

    if (lowerQuery.includes('transaction') || lowerQuery.includes('history') || lowerQuery.includes('records')) {
      const recentTransactions = mockPaymentTransactions.slice(0, 10);
      return `## Fee Transaction History

**Recent Transactions:**
${recentTransactions.map(t => `- **Transaction ID: ${t.transactionId}**\n  - Student ID: ${t.studentId}\n  - Amount: ₹${t.amount.toLocaleString()}\n  - Method: ${t.paymentMethod}\n  - Date: ${t.date.toLocaleDateString()}\n  - Status: ${t.status}`).join('\n')}

**Transaction Types:**
- Full payment
- Partial payment
- Installment payment
- Refund (if applicable)

**Verification Process:**
- Transactions are verified within 24 hours
- Digital receipts provided
- Audit trail maintained`;
    }

    // Default fee management overview
    return `## Fee Management Overview

**Financial Summary:**
- **Total Collected:** ₹${mockFeeSummary.totalCollected.toLocaleString()}
- **Total Pending:** ₹${mockFeeSummary.totalPending.toLocaleString()}
- **Students with Pending Fees:** ${mockFeeSummary.studentsWithPending}

**Fee Structure:**
- Semester-wise fee collection
- Multiple payment methods supported
- Installment options available
- Late payment penalties

**Available Features:**
- Real-time fee status tracking
- Payment transaction history
- Due date notifications
- Payment reminders
- Financial reporting`;
  }

  // Academics & Library queries - Educational resources
  if (lowerQuery.includes('academic') || lowerQuery.includes('academics') || lowerQuery.includes('library') || lowerQuery.includes('books') || lowerQuery.includes('subjects') || lowerQuery.includes('syllabus')) {
    if (lowerQuery.includes('subjects') || lowerQuery.includes('courses') || lowerQuery.includes('curriculum')) {
      return `## Academic Subjects

**Available Subjects:**
${mockAcademicSubjects.map(s => `- **${s.name} (${s.code})**\n  - Type: ${s.type}\n  - Semester: ${s.semester}\n  - Year: ${s.year}\n  - Syllabus Units: ${s.syllabus.length}`).join('\n')}

**Subject Categories:**
- Theory subjects with comprehensive syllabus
- Laboratory subjects with practical components
- Semester-wise organization
- Year-wise progression

**Academic Features:**
- Detailed syllabus breakdown
- Reference book recommendations
- Semester planning
- Progress tracking`;
    }

    if (lowerQuery.includes('library') || lowerQuery.includes('books') || lowerQuery.includes('reading')) {
      return `## Library Resources

**Library Statistics:**
- **Total Books:** ${mockLibraryAnalytics.totalBooks}
- **Available Books:** ${mockLibraryAnalytics.availableBooks}
- **Issued Books:** ${mockLibraryAnalytics.issuedBooks}
- **Total Reads:** ${mockLibraryAnalytics.totalReads}

**Popular Books:**
${mockLibraryBooks.slice(0, 5).map(b => `- **${b.name}**\n  - Author: ${b.author}\n  - Available: ${b.availableCopies}/${b.totalCopies}\n  - Location: ${b.place} - ${b.rackId}`).join('\n')}

**Library Usage:**
- Students using library: ${mockLibraryAnalytics.studentsUsingLibrary}
- Faculty using library: ${mockLibraryAnalytics.facultyUsingLibrary}
- Most read book: ${mockLibraryAnalytics.mostReadBook}

**Borrowing Rules:**
- Books can be borrowed for 14 days
- Renewal available for additional 7 days
- Late return penalties apply
- Reference books for in-library use only`;
    }

    if (lowerQuery.includes('syllabus') || lowerQuery.includes('units') || lowerQuery.includes('topics')) {
      const subject = mockAcademicSubjects[0]; // Show first subject as example
      return `## Syllabus Details

**Sample Subject: ${subject.name}**

**Syllabus Units:**
${subject.syllabus.map((unit, index) => `${index + 1}. ${unit}`).join('\n')}

**Reference Books:**
${subject.referenceBooks.map((book, index) => `${index + 1}. ${book}`).join('\n')}

**Academic Information:**
- Type: ${subject.type}
- Semester: ${subject.semester}
- Year: ${subject.year}

**Study Resources:**
- Detailed unit breakdowns
- Recommended reading materials
- Practical assignments (for lab subjects)
- Assessment guidelines`;
    }

    // Default academics overview
    return `## Academics & Library Overview

**Academic Resources:**
- **Total Subjects:** ${mockAcademicSubjects.length}
- **Library Books:** ${mockLibraryAnalytics.totalBooks}
- **Available Books:** ${mockLibraryAnalytics.availableBooks}

**Key Features:**
- Comprehensive subject syllabus
- Extensive library collection
- Semester-wise organization
- Reference materials

**Available Services:**
- Book borrowing and returns
- Study material access
- Academic counseling
- Progress tracking
- Resource recommendations`;
  }

  // Reports queries - Analytics and insights
  if (lowerQuery.includes('report') || lowerQuery.includes('reports') || lowerQuery.includes('analytics') || lowerQuery.includes('analysis') || lowerQuery.includes('insights')) {
    if (lowerQuery.includes('attendance') || lowerQuery.includes('present') || lowerQuery.includes('absent')) {
      return `## Attendance Reports

**Attendance Analytics:**
- **Average Attendance:** ${dashboardStatsData.averageAttendance}%
- **Total Sessions:** ${dashboardStatsData.totalSessions}
- **Active Sessions:** ${dashboardStatsData.activeSessions}

**Weekly Trends:**
${getWeeklyAttendanceData().map(d => `- ${d.day}: ${d.attendance}% attendance`).join('\n')}

**Department Performance:**
${getDepartmentStats().map(d => `- ${d.name}: ${d.attendance}% (${d.students} students)`).join('\n')}

**Monthly Analysis:**
${getMonthlyTrend().map(w => `- ${w.week}: ${w.present} present, ${w.absent} absent (${Math.round((w.present / (w.present + w.absent)) * 100)}%)`).join('\n')}

**Report Features:**
- Real-time attendance tracking
- Trend analysis
- Department comparisons
- Student performance insights`;
    }

    if (lowerQuery.includes('fee') || lowerQuery.includes('financial') || lowerQuery.includes('payment')) {
      return `## Fee Reports

**Financial Summary:**
- **Total Collected:** ₹${mockFeeSummary.totalCollected.toLocaleString()}
- **Total Pending:** ₹${mockFeeSummary.totalPending.toLocaleString()}
- **Students with Pending:** ${mockFeeSummary.studentsWithPending}

**Payment Status Breakdown:**
- Fully Paid: ${mockStudentFees.filter(f => f.pendingBalance === 0).length} students
- Partially Paid: ${mockStudentFees.filter(f => f.amountPaid > 0 && f.pendingBalance > 0).length} students
- Not Paid: ${mockStudentFees.filter(f => f.amountPaid === 0).length} students

**Transaction Analytics:**
- Total Transactions: ${mockPaymentTransactions.length}
- Successful Payments: ${mockPaymentTransactions.filter(t => t.status === 'successful').length}
- Pending Verifications: ${mockPaymentTransactions.filter(t => t.status === 'pending').length}

**Reporting Features:**
- Payment trend analysis
- Outstanding fee tracking
- Transaction history
- Financial forecasting`;
    }

    if (lowerQuery.includes('library') || lowerQuery.includes('books') || lowerQuery.includes('usage')) {
      return `## Library Reports

**Library Usage Analytics:**
- **Total Books:** ${mockLibraryAnalytics.totalBooks}
- **Available Books:** ${mockLibraryAnalytics.availableBooks}
- **Issued Books:** ${mockLibraryAnalytics.issuedBooks}
- **Total Reads:** ${mockLibraryAnalytics.totalReads}

**User Engagement:**
- Students using library: ${mockLibraryAnalytics.studentsUsingLibrary}
- Faculty using library: ${mockLibraryAnalytics.facultyUsingLibrary}
- Average reading duration: 30 minutes per session

**Popular Resources:**
- Most read book: ${mockLibraryAnalytics.mostReadBook}
- Least read book: ${mockLibraryAnalytics.leastReadBook}
- Peak usage times: Morning and evening hours

**Report Features:**
- Book availability tracking
- Usage pattern analysis
- User engagement metrics
- Collection optimization insights`;
    }

    // Default reports overview
    return `## Reports & Analytics Overview

**Available Reports:**
- Attendance analytics and trends
- Fee collection and payment reports
- Library usage statistics
- Academic performance insights
- System usage analytics

**Key Metrics:**
- Real-time data processing
- Trend analysis and forecasting
- Department-wise breakdowns
- Student performance tracking

**Reporting Features:**
- Automated report generation
- Custom date range selection
- Export capabilities
- Dashboard integration
- Historical data analysis`;
  }

  // Messages queries - Communication system
  if (lowerQuery.includes('message') || lowerQuery.includes('messages') || lowerQuery.includes('communication') || lowerQuery.includes('chat')) {
    return `## Messages & Communication

**Message Statistics:**
- **Total Messages:** ${messagesData.length}
- **Unread Messages:** ${messagesData.filter(m => !m.read).length}
- **System Messages:** ${messagesData.filter(m => m.type === 'system').length}
- **Student Queries:** ${messagesData.filter(m => m.type === 'student_query').length}

**Recent Messages:**
${messagesData.slice(0, 5).map(m => `- **${m.subject}**\n  - From: ${m.sender}\n  - Type: ${m.type}\n  - Date: ${m.timestamp.toLocaleDateString()}\n  - Status: ${m.read ? 'Read' : 'Unread'}`).join('\n')}

**Communication Features:**
- Real-time messaging system
- Message categorization
- Read/unread status tracking
- Sender identification
- Timestamp recording

**Message Types:**
- System notifications
- Student queries
- Faculty communications
- Administrative announcements`;
  }

  // Calendar queries - Schedule and events
  if (lowerQuery.includes('calendar') || lowerQuery.includes('events') || lowerQuery.includes('schedule') || lowerQuery.includes('timetable')) {
    if (lowerQuery.includes('upcoming') || lowerQuery.includes('future') || lowerQuery.includes('next')) {
      const upcomingEvents = calendarEventsData.filter(e => new Date(e.start) > new Date()).slice(0, 5);
      return `## Upcoming Calendar Events

**Next 5 Events:**
${upcomingEvents.map(e => `- **${e.title}**\n  - Date: ${new Date(e.start).toLocaleDateString()}\n  - Time: ${new Date(e.start).toLocaleTimeString()} - ${new Date(e.end).toLocaleTimeString()}\n  - Type: ${e.type}\n  - Faculty: ${e.faculty}`).join('\n')}

**Event Categories:**
- Academic sessions
- Faculty meetings
- Parent-teacher meetings
- Department seminars
- Placement drives

**Calendar Features:**
- Real-time event updates
- Faculty-wise scheduling
- Department organization
- Event notifications`;
    }

    if (lowerQuery.includes('today') || lowerQuery.includes('todays') || lowerQuery.includes('daily')) {
      const today = new Date();
      const todayEvents = calendarEventsData.filter(e => new Date(e.start).toDateString() === today.toDateString());
      return `## Today's Calendar Events

**Today's Schedule:**
${todayEvents.length > 0 ? todayEvents.map(e => `- **${e.title}**\n  - Time: ${new Date(e.start).toLocaleTimeString()} - ${new Date(e.end).toLocaleTimeString()}\n  - Type: ${e.type}\n  - Faculty: ${e.faculty}\n  - Status: ${e.isActive ? 'Active' : 'Scheduled'}`).join('\n') : 'No events scheduled for today'}

**Daily Statistics:**
- Total events: ${todayEvents.length}
- Active sessions: ${todayEvents.filter(e => e.isActive).length}
- Meeting events: ${todayEvents.filter(e => e.type === 'meeting').length}`;
    }

    // Default calendar overview
    return `## Calendar & Events Overview

**Event Statistics:**
- **Total Events:** ${calendarEventsData.length}
- **Active Sessions:** ${calendarEventsData.filter(e => e.isActive).length}
- **Upcoming Events:** ${calendarEventsData.filter(e => new Date(e.start) > new Date()).length}

**Event Types:**
- Academic sessions (${calendarEventsData.filter(e => e.type === 'session').length})
- Faculty meetings (${calendarEventsData.filter(e => e.type === 'meeting').length})

**Calendar Features:**
- Integrated timetable management
- Event scheduling and notifications
- Faculty-wise event tracking
- Department organization
- Real-time status updates`;
  }

  // Contacts queries - Contact information
  if (lowerQuery.includes('contact') || lowerQuery.includes('contacts') || lowerQuery.includes('directory') || lowerQuery.includes('people')) {
    return `## Contacts Directory

**System Users:**
- **Total Users:** ${mockUsers.length}
- **Faculty Members:** ${mockUsers.filter(u => u.role === 'faculty').length}
- **Students:** ${mockUsers.filter(u => u.role === 'student').length}
- **Administrators:** ${mockUsers.filter(u => u.role === 'admin').length}

**Department Distribution:**
${[...new Set(mockUsers.map(u => u.department))].filter(d => d).map(dept => {
  const deptUsers = mockUsers.filter(u => u.department === dept);
  return `- **${dept}:** ${deptUsers.length} users (${deptUsers.filter(u => u.role === 'faculty').length} faculty, ${deptUsers.filter(u => u.role === 'student').length} students)`;
}).join('\n')}

**Contact Features:**
- Role-based user identification
- Department-wise organization
- Contact information management
- User profile access
- Communication integration`;
  }

  // Settings queries - System configuration
  if (lowerQuery.includes('setting') || lowerQuery.includes('settings') || lowerQuery.includes('configuration') || lowerQuery.includes('preferences')) {
    return `## System Settings

**Available Settings:**
- User profile management
- Notification preferences
- Theme customization
- Language selection
- Security settings

**Configuration Options:**
- Attendance threshold settings
- Fee payment reminders
- Calendar notification preferences
- Report generation settings
- Access permission management

**Settings Features:**
- Personalized user experience
- Security configuration
- Notification management
- System preference customization
- Administrative controls`;
  }

  // AI Assistant queries - Self-explanation
  if (lowerQuery.includes('ai assistant') || lowerQuery.includes('ai') || lowerQuery.includes('help') || lowerQuery.includes('what can you do')) {
    return `## AI Assistant Capabilities

**About AttendIQ AI:**
- Intelligent assistant integrated with AttendIQ dashboard
- Provides instant access to system data and features
- Supports all sidebar modules and functionalities

**Available Modules:**
- Dashboard: Statistics and overview
- Generate QR: Session creation and management
- Sessions: Active and historical session tracking
- Attendance: Student attendance monitoring
- Fee Management: Financial tracking and payments
- Academics & Library: Educational resources
- Reports: Analytics and insights
- Messages: Communication system
- Calendar: Events and scheduling
- Contacts: User directory
- Settings: System configuration

**AI Features:**
- Natural language query processing
- Structured response formatting
- Real-time data access
- Module-specific expertise
- Professional and helpful responses`;
  }

  // Search queries - Structured search results
  if (lowerQuery.includes('search') || lowerQuery.includes('find') || lowerQuery.includes('look for')) {
    // Extract search terms (this is a simplified implementation)
    const searchTerms = lowerQuery.replace(/search|find|look for/gi, '').trim().split(' ');

    // Search across different modules
    const results = {
      sessions: mockSessions.filter(s => searchTerms.some(term => s.name.toLowerCase().includes(term) || s.facultyName.toLowerCase().includes(term))),
      students: mockStudentDetails.filter(s => searchTerms.some(term => s.name.toLowerCase().includes(term) || s.rollNumber.toLowerCase().includes(term))),
      books: mockLibraryBooks.filter(b => searchTerms.some(term => b.name.toLowerCase().includes(term) || b.author.toLowerCase().includes(term))),
      events: calendarEventsData.filter(e => searchTerms.some(term => e.title.toLowerCase().includes(term) || e.faculty.toLowerCase().includes(term)))
    };

    return `## Search Results

**Sessions Found:** ${results.sessions.length}
${results.sessions.slice(0, 3).map(s => `- ${s.name} (${s.facultyName})`).join('\n')}

**Students Found:** ${results.students.length}
${results.students.slice(0, 3).map(s => `- ${s.name} (${s.rollNumber})`).join('\n')}

**Books Found:** ${results.books.length}
${results.books.slice(0, 3).map(b => `- ${b.name} by ${b.author}`).join('\n')}

**Events Found:** ${results.events.length}
${results.events.slice(0, 3).map(e => `- ${e.title} (${new Date(e.start).toLocaleDateString()})`).join('\n')}

**Search Tips:**
- Use specific keywords for better results
- Search across sessions, students, books, and events
- Results are limited to top matches`;
  }

  // Default fallback
  return `I'm sorry, I couldn't find specific information for your query. Please try asking about dashboard, QR codes, sessions, attendance, fees, academics, library, reports, messages, calendar, contacts, settings, or other AttendIQ features.`;
}

