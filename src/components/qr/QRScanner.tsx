import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CheckCircle2, XCircle, AlertCircle, RefreshCw, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/MockAuthContext';
import { useAttendance } from '@/contexts/MockAttendanceContext';
import { useToast } from '@/hooks/use-toast';

type ScanStatus = 'idle' | 'scanning' | 'success' | 'error' | 'already-marked';

interface ScanResult {
  status: ScanStatus;
  message: string;
  sessionName?: string;
}

export const QRScanner = () => {
  const { user } = useAuth();
  const { getSessionById, markAttendance, validateLocation, sessions } = useAttendance();
  const { toast } = useToast();
  
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch {
        // Scanner might already be stopped
      }
      scannerRef.current = null;
    }
    setIsScanning(false);
  }, []);

  const handleScanSuccess = useCallback(async (decodedText: string) => {
    if (!user) return;

    try {
      const qrData = JSON.parse(decodedText);
      const { sessionId, validUntil } = qrData;

      // Check if session exists
      const session = getSessionById(sessionId);
      if (!session) {
        setScanResult({
          status: 'error',
          message: 'Invalid QR code. Session not found.',
        });
        await stopScanner();
        return;
      }

      // Check if session is still active
      if (!session.isActive || new Date(validUntil) < new Date()) {
        setScanResult({
          status: 'error',
          message: 'This session has expired.',
        });
        await stopScanner();
        return;
      }

      // Validate location if session has location data
      if (session.location) {
        const locationValidation = await validateLocation(session.location, session.geoFenceRadius || 100);
        if (!locationValidation.isValid) {
          setScanResult({
            status: 'error',
            message: locationValidation.error || 'You must be within 100 meters of the class location to mark attendance.',
          });
          await stopScanner();
          return;
        }
      }

      // Determine if late (more than 10 minutes after start)
      const timeDiff = (new Date().getTime() - new Date(session.startTime).getTime()) / 60000;
      const status = timeDiff > 10 ? 'late' : 'present';

      // Mark attendance
      const record = markAttendance({
        sessionId,
        studentId: user.id,
        studentName: user.name,
        rollNumber: user.rollNumber || '',
        department: user.department || '',
        status,
        verificationMethod: 'qr',
      });

      if (record) {
        setScanResult({
          status: 'success',
          message: status === 'late'
            ? 'Attendance marked as LATE'
            : 'Attendance marked successfully!',
          sessionName: session.name,
        });
        toast({
          title: 'Attendance Marked',
          description: `You've been marked ${status} for ${session.name}`,
        });
      } else {
        setScanResult({
          status: 'already-marked',
          message: 'You have already marked your attendance for this session.',
          sessionName: session.name,
        });
      }

      await stopScanner();
    } catch {
      setScanResult({
        status: 'error',
        message: 'Invalid QR code format.',
      });
      await stopScanner();
    }
  }, [user, getSessionById, markAttendance, validateLocation, stopScanner, toast]);

  const startScanner = useCallback(async () => {
    setScanResult(null);
    setIsScanning(true);

    try {
      const scanner = new Html5Qrcode('qr-reader');
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        handleScanSuccess,
        () => {} // Ignore scan errors (no QR found)
      );
    } catch (err) {
      console.error('Camera error:', err);
      setScanResult({
        status: 'error',
        message: 'Could not access camera. Please grant camera permissions.',
      });
      setIsScanning(false);
    }
  }, [handleScanSuccess]);

  const startScannerWithLocation = useCallback(async () => {
    // Check if geolocation is available
    if (!navigator.geolocation) {
      setScanResult({
        status: 'error',
        message: 'Location access is required to mark attendance.',
      });
      return;
    }

    // Request location permission first
    try {
      await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        });
      });
    } catch (error) {
      setScanResult({
        status: 'error',
        message: 'Location access is required to mark attendance. Please enable location permissions.',
      });
      return;
    }

    // Start scanning
    await startScanner();
  }, [startScanner]);

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, [stopScanner]);

  const activeSessions = sessions.filter(s => s.isActive);

  const getStatusIcon = () => {
    switch (scanResult?.status) {
      case 'success':
        return <CheckCircle2 className="h-16 w-16 text-success" />;
      case 'error':
        return <XCircle className="h-16 w-16 text-destructive" />;
      case 'already-marked':
        return <AlertCircle className="h-16 w-16 text-warning" />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card variant="elevated">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Scan QR Code</CardTitle>
            <CardDescription>
              Scan the QR code displayed by your instructor to mark your attendance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Active Sessions Info */}
            {activeSessions.length > 0 && !isScanning && !scanResult && (
              <div className="rounded-lg bg-success/10 border border-success/20 p-4">
                <p className="text-sm font-medium text-success">
                  {activeSessions.length} active session{activeSessions.length > 1 ? 's' : ''} available
                </p>
                <ul className="mt-2 space-y-1">
                  {activeSessions.slice(0, 3).map(session => (
                    <li key={session.id} className="text-sm text-muted-foreground">
                      • {session.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Scanner Area */}
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <div
                id="qr-reader"
                className={`min-h-[300px] ${!isScanning ? 'hidden' : ''}`}
              />

              {!isScanning && !scanResult && (
                <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
                  <div className="rounded-full bg-primary/10 p-6">
                    <Camera className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">Ready to Scan</h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-[280px]">
                    Position the QR code within the camera frame to mark your attendance
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>Location verification required</span>
                  </div>
                </div>
              )}

              <AnimatePresence>
                {scanResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center"
                  >
                    {getStatusIcon()}
                    <h3 className="mt-4 text-lg font-semibold">{scanResult.message}</h3>
                    {scanResult.sessionName && (
                      <Badge variant="secondary" className="mt-2">
                        {scanResult.sessionName}
                      </Badge>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              {!isScanning && !scanResult && (
                <Button onClick={startScanner} variant="gradient" className="flex-1" size="lg">
                  <Camera className="mr-2 h-5 w-5" />
                  Start Scanning
                </Button>
              )}

              {isScanning && (
                <Button onClick={stopScanner} variant="destructive" className="flex-1" size="lg">
                  Stop Scanning
                </Button>
              )}

              {scanResult && (
                <Button onClick={() => setScanResult(null)} variant="outline" className="flex-1" size="lg">
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Scan Again
                </Button>
              )}
            </div>

            {/* Student Info */}
            {user && (
              <div className="rounded-lg border border-border bg-secondary/30 p-4">
                <p className="text-sm text-muted-foreground">Scanning as:</p>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground">
                  {user.rollNumber} • {user.department}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
