import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ModalConfig {
  type: 'info' | 'success' | 'warning' | 'error' | 'confirm';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

interface DynamicModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ModalConfig;
}

const DynamicModal = ({ isOpen, onClose, config }: DynamicModalProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      if (config.autoClose && config.autoCloseDelay) {
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onClose, 300);
        }, config.autoCloseDelay);
      }
    } else {
      setIsVisible(false);
    }
  }, [isOpen, config.autoClose, config.autoCloseDelay, onClose]);

  const getIcon = () => {
    switch (config.type) {
      case 'success':
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-6 w-6 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="h-6 w-6 text-red-500" />;
      case 'info':
      default:
        return <Info className="h-6 w-6 text-blue-500" />;
    }
  };

  const getBadgeVariant = () => {
    switch (config.type) {
      case 'success':
        return 'default';
      case 'warning':
        return 'secondary';
      case 'error':
        return 'destructive';
      case 'info':
      default:
        return 'outline';
    }
  };

  const handleConfirm = () => {
    if (config.onConfirm) {
      config.onConfirm();
    }
    onClose();
  };

  const handleCancel = () => {
    if (config.onCancel) {
      config.onCancel();
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-md">
              <CardHeader className="relative">
                <div className="flex items-center gap-3">
                  {getIcon()}
                  <div className="flex-1">
                    <CardTitle className="text-lg">{config.title}</CardTitle>
                  </div>
                  <Badge variant={getBadgeVariant()} className="capitalize">
                    {config.type}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8"
                  onClick={onClose}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{config.message}</p>

                <div className="flex gap-3 justify-end">
                  {config.type === 'confirm' ? (
                    <>
                      <Button variant="outline" onClick={handleCancel}>
                        {config.cancelText || 'Cancel'}
                      </Button>
                      <Button onClick={handleConfirm}>
                        {config.confirmText || 'Confirm'}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={handleConfirm}>
                      {config.confirmText || 'OK'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DynamicModal;
