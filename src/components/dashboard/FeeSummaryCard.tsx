import { motion } from 'framer-motion';
import { DollarSign, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useFee } from '@/contexts/MockFeeContext';

export const FeeSummaryCard = () => {
  const { feeSummary, facultyPaymentSummary } = useFee();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card variant="elevated" className="h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Student Fee Summary</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Total Collected */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="text-sm font-medium">Total Collected</span>
              </div>
              <span className="text-lg font-bold text-success">
                {formatCurrency(feeSummary.totalCollected)}
              </span>
            </div>

            {/* Total Pending */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium">Total Pending</span>
              </div>
              <span className="text-lg font-bold text-destructive">
                {formatCurrency(feeSummary.totalPending)}
              </span>
            </div>

            {/* Students with Pending Fees */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium">Students with Pending</span>
              </div>
              <Badge variant="destructive" className="text-sm">
                {feeSummary.studentsWithPending}
              </Badge>
            </div>

            {/* Collection Rate */}
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Collection Rate</span>
                <span className="font-medium">
                  {((feeSummary.totalCollected / (feeSummary.totalCollected + feeSummary.totalPending)) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 mt-1">
                <div
                  className="bg-success h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${(feeSummary.totalCollected / (feeSummary.totalCollected + feeSummary.totalPending)) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
