import { motion } from 'framer-motion';
import { MessageSquare, Clock, User, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { mockMessages } from '@/data/mockData';
import { useState } from 'react';

const MessagesPage = () => {
  const [newMessage, setNewMessage] = useState('');
  const [recipient, setRecipient] = useState('');

  const handleSendMessage = () => {
    // Mock send functionality
    console.log('Sending message:', newMessage, 'to:', recipient);
    setNewMessage('');
    setRecipient('');
  };

  const getMessageEmoji = (type: string) => {
    switch (type) {
      case 'system': return '🔔';
      case 'urgent': return '🚨';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return '💬';
    }
  };

  const getMessageColor = (type: string) => {
    switch (type) {
      case 'system': return 'text-blue-500';
      case 'urgent': return 'text-red-500';
      case 'success': return 'text-green-500';
      case 'info': return 'text-purple-500';
      default: return 'text-gray-500';
    }
  };

  // Message stats
  const totalMessages = mockMessages.length;
  const unreadMessages = mockMessages.filter(m => !m.read).length;
  const sentToday = mockMessages.filter(m => {
    const today = new Date();
    const messageDate = new Date(m.timestamp);
    return messageDate.toDateString() === today.toDateString();
  }).length;
  const responseRate = Math.round((mockMessages.filter(m => m.type === 'success').length / totalMessages) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-3xl font-bold">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Communicate with students and faculty members.
        </p>
      </motion.div>

      {/* Message Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-4"
      >
        {[
          { label: 'Total Messages', value: totalMessages.toString(), trend: 'All time', icon: '💬', color: 'text-pink-600' },
          { label: 'Unread Messages', value: unreadMessages.toString(), trend: 'Pending', icon: '📬', color: 'text-pink-600' },
          { label: 'Sent Today', value: sentToday.toString(), trend: 'Today', icon: '📤', color: 'text-pink-600' },
          { label: 'Response Rate', value: `${responseRate}%`, trend: 'Success', icon: '✅', color: 'text-pink-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-pink-700">{stat.label}</p>
                  <motion.p
                    key={stat.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 text-2xl font-bold text-pink-800"
                  >
                    {stat.value}
                  </motion.p>
                  <motion.p
                    key={stat.trend}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className={`text-xs ${stat.color}`}
                  >
                    {stat.trend}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-4xl">{stat.icon}</span>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Messages List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Recent Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-lg border hover:shadow-md transition-shadow duration-200 hover:border-primary/20"
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${message.type === 'system' ? 'bg-blue-100' : 'bg-green-100'}`}>
                        <span className="text-lg">{getMessageEmoji(message.type)}</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate">{message.subject}</p>
                        {!message.read && (
                          <Badge variant="destructive" className="text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{message.sender}</p>
                      <p className="text-sm mt-1">{message.content}</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-muted-foreground mr-1" />
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Send Message */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="text-lg mr-2">📤</span>
                  Send Message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <label className="text-sm font-medium">Recipient</label>
                  <Input
                    placeholder="Enter recipient name or email"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    placeholder="Type your message here..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                >
                  <Button
                    onClick={handleSendMessage}
                    className="w-full hover:scale-105 transition-transform duration-200"
                    disabled={!newMessage.trim() || !recipient.trim()}
                  >
                    <span className="mr-2">📤</span>
                    Send Message
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
