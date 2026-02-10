import { QRGenerator } from '@/components/qr/QRGenerator';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const GenerateQRPage = () => {
  const qrStats = [
    { label: 'Active Sessions', value: '3', icon: '📱', color: 'text-green-500' },
    { label: 'QR Codes Generated', value: '24', icon: '🔄', color: 'text-blue-500' },
    { label: 'Students Scanned', value: '156', icon: '👥', color: 'text-purple-500' },
    { label: 'Success Rate', value: '98%', icon: '✅', color: 'text-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="font-display text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            📱 Generate QR Code
          </h1>
          <p className="mt-1 bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent font-medium">
            Create a secure, time-bound QR code for your class session
          </p>
        </motion.div>

      {/* QR Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {qrStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 text-2xl font-bold"
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={`text-4xl ${stat.color}`}>{stat.icon}</span>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <QRGenerator />
        </motion.div>
      </div>
    </div>
  );
};

export default GenerateQRPage;
