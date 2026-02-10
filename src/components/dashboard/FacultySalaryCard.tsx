import { motion } from 'framer-motion';
import { Calendar, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/MockAuthContext';
import { useFee } from '@/contexts/MockFeeContext';

export const FacultySalaryCard = () => {
  const { user } = useAuth();
  const { getFacultyMonthlySalaries } = useFee();

  const monthlySalaries = user?.facultyId ? getFacultyMonthlySalaries(user.facultyId) : [];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500 hover:bg-green-600 text-xs">Paid</Badge>;
      case 'partially_paid':
        return <Badge className="bg-yellow-500 hover:bg-yellow-600 text-xs">Partial</Badge>;
      case 'pending':
        return <Badge className="bg-orange-500 hover:bg-orange-600 text-xs">Pending</Badge>;
      default:
        return <Badge variant="secondary" className="text-xs">Unknown</Badge>;
    }
  };

  if (monthlySalaries.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card variant="elevated" className="h-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Salary Records</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">No salary data available</p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card variant="elevated" className="h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Monthly Salary Records</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Month</TableHead>
                  <TableHead className="text-xs">Salary</TableHead>
                  <TableHead className="text-xs">Paid</TableHead>
                  <TableHead className="text-xs">Pending</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlySalaries.slice(0, 3).map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="text-xs font-medium">{record.salaryMonth.split(' ')[0]}</TableCell>
                    <TableCell className="text-xs">{formatCurrency(record.monthlySalary)}</TableCell>
                    <TableCell className="text-xs text-green-600">{formatCurrency(record.amountPaid)}</TableCell>
                    <TableCell className="text-xs text-orange-600">{formatCurrency(record.pendingAmount)}</TableCell>
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {monthlySalaries.length > 3 && (
              <p className="text-xs text-muted-foreground text-center">
                Showing last 3 months. View full details in Fee Management.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
