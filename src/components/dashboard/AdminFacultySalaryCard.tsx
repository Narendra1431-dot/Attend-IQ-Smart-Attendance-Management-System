import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useFee } from '@/contexts/MockFeeContext';
import { mockUsers } from '@/data/mockData';

export const AdminFacultySalaryCard = () => {
  const { user } = useAuth();
  const { facultyPayments } = useFee();

  // Get all faculty users
  const facultyUsers = mockUsers.filter(u => u.role === 'faculty');

  // Get all unique months from faculty payments
  const allMonths = useMemo(() => {
    const months = new Set<string>();
    facultyPayments.forEach(payment => {
      months.add(payment.salaryMonth);
    });
    return Array.from(months).sort((a, b) => {
      // Sort months in descending order (latest first)
      const dateA = new Date(a);
      const dateB = new Date(b);
      return dateB.getTime() - dateA.getTime();
    });
  }, [facultyPayments]);

  // Get salary data grouped by month
  const monthlyData = useMemo(() => {
    const data: { [month: string]: string[] } = {};

    // Custom order for faculty names
    const customOrder = ['Yashoda Krishna', 'Madhu Babu', 'Aditya', 'Lavanya'];

    const sortFacultyNames = (names: string[]) => {
      return names.sort((a, b) => {
        const aIndex = customOrder.indexOf(a);
        const bIndex = customOrder.indexOf(b);

        // If both names are in custom order, sort by their position
        if (aIndex !== -1 && bIndex !== -1) {
          return aIndex - bIndex;
        }

        // If only one is in custom order, prioritize it
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;

        // If neither is in custom order, sort alphabetically
        return a.localeCompare(b);
      });
    };

    allMonths.forEach(month => {
      const facultyForMonth = facultyPayments
        .filter(p => p.salaryMonth === month)
        .map(p => {
          const faculty = facultyUsers.find(f => f.facultyId === p.facultyId);
          return faculty?.name || 'Unknown';
        });

      data[month] = sortFacultyNames(facultyForMonth);
    });

    return data;
  }, [allMonths, facultyPayments, facultyUsers]);

  // Only show for admin users
  if (user?.role !== 'admin') {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card variant="elevated" className="h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-sm font-medium">Faculty Salary Overview</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {allMonths.map((month) => (
              <div key={month} className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">{month}:</h3>
                <ul className="space-y-1">
                  {monthlyData[month].map((facultyName, index) => (
                    <li key={index} className="text-sm">
                      - {facultyName}
                    </li>
                  ))}
                  {monthlyData[month].length === 0 && (
                    <li className="text-sm text-muted-foreground">No faculty records</li>
                  )}
                </ul>
              </div>
            ))}

            {allMonths.length === 0 && (
              <p className="text-muted-foreground text-sm text-center py-4">
                No faculty salary data available
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
