import { QRScanner } from '@/components/qr/QRScanner';
import { motion } from 'framer-motion';

const ScanPage = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <h1 className="font-display text-3xl font-bold">Mark Attendance</h1>
        <p className="mt-1 text-muted-foreground">
          Scan the QR code shown by your instructor
        </p>
      </motion.div>

      <QRScanner />
    </div>
  );
};

export default ScanPage;
