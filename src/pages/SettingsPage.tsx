import { motion } from 'framer-motion';
import { User, Bell, Shield, Palette, HelpCircle, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/MockAuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useState } from 'react';

const SettingsPage = () => {
  const { user, logout, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    facultyId: user?.facultyId || '',
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    updateUser(profileData);
  };

  const settingsSections = [
    {
      icon: User,
      title: 'Profile Settings',
      description: 'Manage your personal information',
      content: (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => handleProfileChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                value={profileData.department}
                onChange={(e) => handleProfileChange('department', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" value={user?.role || ''} disabled className="capitalize" />
            </div>
          </div>
          {user?.role === 'faculty' && (
            <div className="space-y-2">
              <Label htmlFor="facultyId">Faculty ID Number</Label>
              <Input
                id="facultyId"
                value={profileData.facultyId}
                disabled
                className="bg-muted"
              />
            </div>
          )}
          <Button onClick={handleSaveProfile}>Save Changes</Button>
        </div>
      ),
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Configure your notification preferences',
      content: (
        <div className="space-y-4">
          {[
            { label: 'Email Notifications', description: 'Receive updates via email', defaultChecked: true },
            { label: 'Session Reminders', description: 'Get notified before sessions start', defaultChecked: true },
            { label: 'Attendance Alerts', description: 'Alert when attendance drops below threshold', defaultChecked: false },
            { label: 'Weekly Reports', description: 'Receive weekly attendance summary', defaultChecked: true },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">{setting.label}</p>
                <p className="text-sm text-muted-foreground">{setting.description}</p>
              </div>
              <Switch defaultChecked={setting.defaultChecked} />
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Manage your security settings',
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <Input id="current-password" type="password" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input id="new-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input id="confirm-password" type="password" />
            </div>
          </div>
          <Button>Update Password</Button>
          <Separator className="my-4" />
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Switch />
          </div>
        </div>
      ),
    },
    {
      icon: Palette,
      title: 'Appearance',
      description: 'Customize the look and feel',
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-muted-foreground">Toggle dark theme</p>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="font-medium">Compact View</p>
              <p className="text-sm text-muted-foreground">Use compact layout for tables</p>
            </div>
            <Switch />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your account and preferences
        </p>
      </motion.div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>{section.content}</CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Help & Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-info/10 p-2.5">
                <HelpCircle className="h-5 w-5 text-info" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Need Help?</p>
                <p className="text-sm text-muted-foreground">Contact support team</p>
              </div>
              <Button variant="outline" size="sm">Contact</Button>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-destructive/10 p-2.5">
                <LogOut className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Sign Out</p>
                <p className="text-sm text-muted-foreground">Log out of your account</p>
              </div>
              <Button variant="destructive" size="sm" onClick={logout}>Sign Out</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPage;
