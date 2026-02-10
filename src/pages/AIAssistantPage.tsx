import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { useAuth } from '@/contexts/MockAuthContext';
import { getAIResponse } from '@/data/aiKnowledgeBase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const formatAIResponse = (text: string) => {
  // Split by lines and process each line
  const lines = text.split('\n');

  return lines.map((line, index) => {
    // Headers with emojis and colors
    if (line.startsWith('## ')) {
      const headerText = line.replace('## ', '');
      return (
        <div key={index} className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          {headerText}
        </div>
      );
    }

    // Bullet points with colors
    if (line.startsWith('• ')) {
      return (
        <div key={index} className="text-green-700 mb-1 flex items-start gap-2">
          <span className="text-green-500 mt-0.5">•</span>
          <span>{line.replace('• ', '')}</span>
        </div>
      );
    }

    // Bold text with arrows
    if (line.startsWith('**') && line.endsWith('**')) {
      return (
        <div key={index} className="text-purple-600 font-semibold mb-2 flex items-center gap-2">
          <span className="text-purple-400">➤</span>
          {line.replace(/\*\*/g, '')}
        </div>
      );
    }

    // List items with dashes
    if (line.startsWith('- ')) {
      return (
        <div key={index} className="text-gray-700 mb-1 flex items-start gap-2">
          <span className="text-blue-400 mt-0.5">▸</span>
          <span>{line.replace('- ', '')}</span>
        </div>
      );
    }

    // Empty lines
    if (line.trim() === '') {
      return <div key={index} className="h-2"></div>;
    }

    // Regular text
    return (
      <div key={index} className="text-gray-800 mb-2">
        {line}
      </div>
    );
  });
};

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const AIAssistantPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: `Hello ${user?.name}! I'm your AI assistant for AttendIQ. I can help you with timetable, calendar, attendance, and more. What would you like to know?`,
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage.text, user?.role || 'student');
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Assistant
            </h1>
            <p className="text-sm text-gray-600">
              Your intelligent guide for AttendIQ ✨
            </p>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-blue-50/30">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-3 max-w-[85%]',
              message.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            )}
          >
            <div className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full shadow-md',
              message.sender === 'user'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
            )}>
              {message.sender === 'user' ? (
                <User className="h-5 w-5" />
              ) : (
                <Bot className="h-5 w-5" />
              )}
            </div>
            <div className={cn(
              'rounded-2xl px-4 py-3 shadow-md max-w-md',
              message.sender === 'user'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-md'
                : 'bg-white border border-gray-200 rounded-bl-md'
            )}>
              {message.sender === 'ai' ? (
                <div className="space-y-1">
                  {formatAIResponse(message.text)}
                </div>
              ) : (
                <p className="text-sm leading-relaxed">{message.text}</p>
              )}
              <p className={cn(
                "text-xs mt-2 opacity-70",
                message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
              )}>
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md">
              <Bot className="h-5 w-5" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-md">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white/80 backdrop-blur-sm p-4 shadow-lg">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="💬 Ask me anything about AttendIQ..."
              className="pr-12 py-3 rounded-full border-2 border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-gray-50"
              disabled={isTyping}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                size="sm"
                className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-md"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3 text-center">
          💡 Try asking about attendance, timetable, calendar, or general help
        </p>
      </div>
    </div>
  );
};

export default AIAssistantPage;
