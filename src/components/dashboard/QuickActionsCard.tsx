import { motion } from 'framer-motion';
import { QrCode, Calendar, BarChart3, Settings, FileText, Users, MessageSquare, Phone, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/MockAuthContext';
import { useNavigate } from 'react-router-dom';

interface ModalConfig {
  type: string;
  title: string;
  message: string;
  confirmText: string;
}

const QuickActionsCard = ({ onOpenModal }: { onOpenModal?: (config: ModalConfig) => void }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Generate QR',
      description: 'Create QR codes for sessions',
      icon: QrCode,
      path: '/generate-qr',
      roles: ['faculty', 'admin']
    },
    {
      title: 'Sessions',
      description: 'Manage your sessions',
      icon: Calendar,
      path: '/sessions',
      roles: ['faculty', 'admin']
    },
    {
      title: 'Attendance',
      description: 'View attendance records',
      icon: Users,
      path: '/attendance',
      roles: ['faculty', 'admin', 'student']
    },
    {
      title: 'Reports',
      description: 'Generate reports',
      icon: BarChart3,
      path: '/reports',
      roles: ['faculty', 'admin']
    },
    {
      title: 'Settings',
      description: 'System settings',
      icon: Settings,
      path: '/settings',
      roles: ['admin']
    },
    {
      title: 'Messages',
      description: 'View messages and notifications',
      icon: MessageSquare,
      path: '/messages',
      roles: ['faculty', 'admin']
    },
    {
      title: 'Contact Details',
      description: 'Student contact information',
      icon: Phone,
      path: '/contacts',
      roles: ['faculty', 'admin']
    },
    {
      title: 'Calendar',
      description: 'Dynamic calendar view',
      icon: CalendarDays,
      path: '/calendar',
      roles: ['faculty', 'admin', 'student']
    }
  ];

  const availableActions = actions.filter(action =>
    action.roles.includes(user?.role || '')
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-gradient-to-br from-white to-purple-50/50 p-1 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Card className="bg-gradient-to-br from-white/90 to-purple-50/30 backdrop-blur-sm border-white/50">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
            ⚡ Quick Actions Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            className="grid grid-cols-2 gap-4"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            initial="hidden"
            animate="visible"
          >
            {availableActions.map((action, index) => (
              <motion.div
                key={action.title}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0 },
                }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    className="h-auto p-5 flex flex-col items-center space-y-3 hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 border-2 border-gray-200 hover:border-blue-300 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    onClick={() => {
                      if (action.title === 'Messages' && onOpenModal) {
                        onOpenModal({
                          type: 'info',
                          title: 'Messages',
                          message: 'You have 3 unread messages. Check your inbox for updates.',
                          confirmText: 'View Messages'
                        });
                      } else if (action.title === 'Contact Details' && onOpenModal) {
                        onOpenModal({
                          type: 'info',
                          title: 'Contact Details',
                          message: 'Student contact information is available in the student management section.',
                          confirmText: 'Go to Students'
                        });
                      } else {
                        navigate(action.path);
                      }
                    }}
                  >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <action.icon className="h-8 w-8 text-blue-600" />
                  </motion.div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-gray-800">{action.title}</div>
                    <div className="text-xs text-gray-600 font-medium">{action.description}</div>
                  </div>
                </Button>
              </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default QuickActionsCard;
