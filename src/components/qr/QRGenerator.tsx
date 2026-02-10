import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { format, addMinutes, addDays } from 'date-fns';
import { Clock, Copy, Check, RefreshCw, Users, AlertCircle, Calendar, Play, Pause, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/contexts/MockAuthContext';
import { useAttendance } from '@/contexts/MockAttendanceContext';
import { mockSubjects } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import { cn } from '@/lib/utils';

export const QRGenerator = () => {
  const { user } = useAuth();
  const { createSession, getAttendanceBySession, sessions, endSession } = useAttendance();
  const { toast } = useToast();

  const [sessionName, setSessionName] = useState('Data Structures - Lecture 15');
  const [selectedSubject, setSelectedSubject] = useState('s1');
  const [duration, setDuration] = useState('60');
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [qrValue, setQrValue] = useState('');
  const [copied, setCopied] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [sessionType, setSessionType] = useState<'now' | 'later'>('now');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [startTime, setStartTime] = useState('');
  const [geoFenceRadius, setGeoFenceRadius] = useState('100');

  const currentSession = sessions.find(s => s.id === activeSession);
  const attendanceCount = activeSession ? getAttendanceBySession(activeSession).length : 0;

  useEffect(() => {
    if (!currentSession?.isActive) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(currentSession.endTime).getTime();
      const remaining = Math.max(0, Math.floor((end - now) / 1000));
      setTimeRemaining(remaining);

      if (remaining === 0) {
        endSession(currentSession.id);
        setActiveSession(null);
        toast({
          title: 'Session Ended',
          description: 'The attendance session has automatically ended.',
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentSession, endSession, toast]);

  const generateQR = useCallback(async () => {
    if (!sessionName || !selectedSubject || !user) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all fields before generating QR code.',
        variant: 'destructive',
      });
      return;
    }

    const subject = mockSubjects.find(s => s.id === selectedSubject);
    if (!subject) return;

    let startTimeDate: Date;
    let endTimeDate: Date;

    if (sessionType === 'later' && selectedDate && startTime) {
      const [hours, minutes] = startTime.split(':').map(Number);
      startTimeDate = new Date(selectedDate);
      startTimeDate.setHours(hours, minutes, 0, 0);
      endTimeDate = addMinutes(startTimeDate, parseInt(duration));

      // Check if scheduled time is in the future
      if (startTimeDate <= new Date()) {
        toast({
          title: 'Invalid Schedule',
          description: 'Scheduled time must be in the future.',
          variant: 'destructive',
        });
        return;
      }
    } else {
      startTimeDate = new Date();
      endTimeDate = addMinutes(startTimeDate, parseInt(duration));
    }

    // Capture current location for geo-fencing if radius > 0
    let location: { latitude: number; longitude: number } | undefined;
    if (parseInt(geoFenceRadius) > 0) {
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
          }
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000
          });
        });
        location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
      } catch (error) {
        console.warn('Could not get location for session:', error);
        // Continue without location - session can still be created
      }
    }

    const session = await createSession({
      name: sessionName,
      subject: subject.name,
      facultyId: user.id,
      facultyName: user.name,
      department: subject.department,
      startTime: startTimeDate,
      endTime: endTimeDate,
      isActive: sessionType === 'now', // Only active if starting now
      isLocked: false,
      createdAt: new Date(),
      location,
      geoFenceRadius: parseInt(geoFenceRadius),
    });

    // Only generate QR and set active session for immediate sessions
    if (sessionType === 'now' && session) {
      const qrData = `QR_${session.id}_${Date.now()}`;
      setQrValue(qrData);
      setActiveSession(session.id);
      setTimeRemaining(parseInt(duration) * 60);
    }

    toast({
      title: sessionType === 'later' ? 'Session Scheduled' : 'Session Created',
      description: sessionType === 'later'
        ? `Session scheduled for ${format(startTimeDate, 'PPP p')}`
        : `QR code generated for "${sessionName}"`,
    });
  }, [sessionName, selectedSubject, user, duration, sessionType, selectedDate, startTime, geoFenceRadius, createSession, toast]);

  const regenerateQR = useCallback(() => {
    if (!activeSession || !currentSession) return;
    
    const newQrCode = `QR_${uuidv4().slice(0, 8).toUpperCase()}`;
    const qrData = JSON.stringify({
      sessionId: currentSession.id,
      qrCode: newQrCode,
      timestamp: new Date().toISOString(),
      validUntil: currentSession.endTime.toISOString(),
    });

    setQrValue(qrData);
    toast({
      title: 'QR Regenerated',
      description: 'A new QR code has been generated for this session.',
    });
  }, [activeSession, currentSession, toast]);

  const handleEndSession = useCallback(() => {
    if (activeSession) {
      endSession(activeSession);
      setActiveSession(null);
      setQrValue('');
      toast({
        title: 'Session Ended',
        description: 'The attendance session has been ended manually.',
      });
    }
  }, [activeSession, endSession, toast]);

  const copyToClipboard = async () => {
    if (qrValue) {
      await navigator.clipboard.writeText(qrValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Configuration Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card variant="elevated" className="h-full">
          <CardHeader>
            <CardTitle style={{ background: 'linear-gradient(to right, #2563eb, #9333ea, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Create Attendance Session</CardTitle>
            <CardDescription style={{ background: 'linear-gradient(to right, #475569, #64748b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Generate a secure QR code for your class</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sessionName" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Session Name</Label>
              <Input
                id="sessionName"
                placeholder="e.g., Data Structures - Lecture 15"
                value={sessionName}
                onChange={(e) => setSessionName(e.target.value)}
                disabled={!!activeSession}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Subject</Label>
              <Select
                value={selectedSubject}
                onValueChange={setSelectedSubject}
                disabled={!!activeSession}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {mockSubjects.map(subject => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name} ({subject.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Session Duration</Label>
              <Select
                value={duration}
                onValueChange={setDuration}
                disabled={!!activeSession}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="90">1.5 hours</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Session Type Selection */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Session Type</Label>
                <RadioGroup
                  value={sessionType}
                  onValueChange={(value: 'now' | 'later') => setSessionType(value)}
                  disabled={!!activeSession}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="now" id="now" />
                    <Label htmlFor="now" className="bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent">Start Now</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="later" id="later" />
                    <Label htmlFor="later" className="bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent">Schedule for Later</Label>
                  </div>
                </RadioGroup>
              </div>

              {sessionType === 'later' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !selectedDate && "text-muted-foreground"
                          )}
                          disabled={!!activeSession}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startTime" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      disabled={!!activeSession}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Geo-Fence Radius */}
            <div className="space-y-2">
              <Label htmlFor="geoFenceRadius" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">
                <MapPin className="h-4 w-4" />
                Geo-Fence Radius (meters)
              </Label>
              <Input
                id="geoFenceRadius"
                type="number"
                min="0"
                max="1000"
                value={geoFenceRadius}
                onChange={(e) => setGeoFenceRadius(e.target.value)}
                disabled={!!activeSession}
                placeholder="100"
              />
              <p className="text-xs text-muted-foreground">
                Set to 0 to disable location verification. Students must be within this radius to mark attendance.
              </p>
            </div>

            <div className="flex gap-3">
              {!activeSession ? (
                <Button onClick={generateQR} variant="gradient" className="flex-1" size="lg">
                  Generate QR Code
                </Button>
              ) : (
                <>
                  <Button onClick={regenerateQR} variant="outline" className="flex-1">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </Button>
                  <Button onClick={handleEndSession} variant="destructive" className="flex-1">
                    End Session
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* QR Display Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card variant="elevated" className="h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">QR Code</CardTitle>
              {activeSession && (
                <Badge variant="active" className="gap-1">
                  <span className="h-2 w-2 rounded-full bg-current" />
                  Live Session
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {qrValue && activeSession ? (
                <motion.div
                  key="qr"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-6"
                >
                  {/* QR Code */}
                  <div className="flex justify-center">
                    <div className="rounded-2xl bg-card p-4 shadow-lg border border-border hover:shadow-xl transition-shadow duration-200">
                      <QRCodeSVG
                        value={qrValue || 'test'}
                        size={220}
                        level="H"
                        includeMargin
                        bgColor="#ffffff"
                        fgColor="#000000"
                      />
                      <p className="mt-2 text-xs text-muted-foreground">QR Value: {qrValue}</p>
                    </div>
                  </div>

                  {/* Timer */}
                  <div className="flex items-center justify-center gap-2 text-2xl font-bold font-display">
                    <Clock className="h-6 w-6 text-muted-foreground" />
                    <span className={timeRemaining < 300 ? 'text-destructive' : ''}>
                      {formatTime(timeRemaining)}
                    </span>
                    <span className="text-sm font-normal text-muted-foreground">remaining</span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-secondary/50 p-4 text-center">
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span className="text-sm bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Marked</span>
                      </div>
                      <p className="mt-1 text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{attendanceCount}</p>
                    </div>
                    <div className="rounded-lg bg-secondary/50 p-4 text-center">
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">Status</span>
                      </div>
                      <Badge variant="success" className="mt-2">Active</Badge>
                    </div>
                  </div>

                  {/* Copy Button */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={copyToClipboard}
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Session Data
                      </>
                    )}
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="rounded-full bg-muted p-6">
                    <QRCodeSVG value="placeholder" size={100} className="opacity-20" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">No Active Session</h3>
                  <p className="mt-2 text-sm bg-gradient-to-r from-slate-600 to-slate-500 bg-clip-text text-transparent max-w-[250px]">
                    Configure the session details and click "Generate QR Code" to start
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
