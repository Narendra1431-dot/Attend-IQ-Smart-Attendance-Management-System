import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, BookOpen, Users, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/MockAuthContext';
import { useToast } from '@/hooks/use-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      toast({
        title: 'Welcome back!',
        description: 'Successfully logged in.',
      });
      navigate('/dashboard');
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid email or password.',
        variant: 'destructive',
      });
    }

    setIsLoading(false);
  };

  const demoAccounts = [
    { email: 'yashoda@iit.edu', role: 'Faculty', password: 'password123' },
    { email: 'pranavi@iit.edu', role: 'Student', password: 'password123' },
    { email: 'admin@iit.edu', role: 'Admin', password: 'admin123' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-sky-900 relative overflow-hidden font-sans">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.4, 0.8, 1.2, 1],
            x: [0, 80, -20, 60, 0],
            y: [0, -40, 20, -60, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 0.7, 1.5, 0.9, 1.2],
            x: [0, -60, 40, -80, 0],
            y: [0, 50, -30, 70, 0],
            rotate: [0, -120, -240, -360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-sky-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.6, 0.6, 1.3, 1],
            x: [0, 70, -50, 90, 0],
            y: [0, -70, 40, -80, 0],
            rotate: [0, 180, 0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-sky-400/20 to-indigo-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Floating Academic Icons & Emojis */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Academic Icons */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-32 left-32 text-indigo-300/30"
        >
          <GraduationCap className="w-12 h-12" />
        </motion.div>

        {/* Animated Emojis */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute top-20 right-20 text-4xl opacity-20"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{
            y: [0, 25, 0],
            x: [0, -15, 0],
            rotate: [0, -180, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute bottom-32 left-20 text-3xl opacity-25"
        >
          🌟
        </motion.div>
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 45, -45, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5
          }}
          className="absolute top-1/2 left-16 text-2xl opacity-30"
        >
          💫
        </motion.div>
        <motion.div
          animate={{
            y: [0, 18, 0],
            x: [0, 25, 0],
            rotate: [0, -90, 90, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
          className="absolute bottom-20 right-10 text-3xl opacity-20"
        >
          🎓
        </motion.div>
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 180, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute top-40 right-1/3 text-2xl opacity-25"
        >
          📚
        </motion.div>

        {/* Additional Animated Emojis */}
        <motion.div
          animate={{
            y: [0, -35, 0],
            x: [0, 30, 0],
            rotate: [0, 270, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8
          }}
          className="absolute top-16 left-1/4 text-3xl opacity-15"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{
            y: [0, 22, 0],
            rotate: [0, -270, 0],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.2
          }}
          className="absolute bottom-16 right-1/3 text-2xl opacity-20"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{
            y: [0, -28, 0],
            x: [0, -20, 0],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.5
          }}
          className="absolute top-2/3 left-20 text-3xl opacity-18"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{
            y: [0, 32, 0],
            x: [0, 18, 0],
            rotate: [0, -360, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.8
          }}
          className="absolute bottom-24 left-1/3 text-2xl opacity-22"
        >
          📊
        </motion.div>
        <motion.div
          animate={{
            y: [0, -24, 0],
            rotate: [0, 180, 0],
            scale: [1, 0.85, 1],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.2
          }}
          className="absolute top-1/4 right-16 text-3xl opacity-16"
        >
          🧠
        </motion.div>

        {/* More Magical Emojis */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, -25, 0],
            rotate: [0, 45, -45, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2
          }}
          className="absolute top-1/6 right-1/4 text-2xl opacity-25"
        >
          💡
        </motion.div>
        <motion.div
          animate={{
            y: [0, 28, 0],
            rotate: [0, -90, 90, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.8
          }}
          className="absolute bottom-1/3 left-1/6 text-3xl opacity-14"
        >
          🎪
        </motion.div>
        <motion.div
          animate={{
            y: [0, -32, 0],
            x: [0, 35, 0],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.8
          }}
          className="absolute top-2/3 right-1/6 text-2xl opacity-18"
        >
          🎭
        </motion.div>
        <motion.div
          animate={{
            y: [0, 26, 0],
            x: [0, -30, 0],
            rotate: [0, 270, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6
          }}
          className="absolute bottom-1/6 right-1/6 text-3xl opacity-25"
        >
          🎪
        </motion.div>
        <motion.div
          animate={{
            y: [0, -38, 0],
            rotate: [0, -360, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 21,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.5
          }}
          className="absolute top-1/5 left-1/3 text-2xl opacity-20"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{
            y: [0, 34, 0],
            x: [0, 28, 0],
            rotate: [0, 90, -90, 0],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.9
          }}
          className="absolute bottom-2/3 left-2/3 text-3xl opacity-15"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, -22, 0],
            rotate: [0, 360, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.2
          }}
          className="absolute top-3/4 right-2/3 text-2xl opacity-18"
        >
          💎
        </motion.div>

        {/* Ultra Magical Emojis */}
        <motion.div
          animate={{
            y: [0, -45, 0],
            x: [0, 40, 0],
            rotate: [0, 720, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
          className="absolute top-1/8 left-1/5 text-4xl opacity-10"
        >
          🌈
        </motion.div>
        <motion.div
          animate={{
            y: [0, 42, 0],
            rotate: [0, -540, 0],
            scale: [1, 0.6, 1],
            x: [0, -35, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.7
          }}
          className="absolute bottom-1/4 right-1/5 text-3xl opacity-25"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{
            y: [0, -50, 0],
            x: [0, 45, 0],
            rotate: [0, 1080, 0],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "linear",
            delay: 2.1
          }}
          className="absolute top-1/4 left-1/2 text-2xl opacity-25"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{
            y: [0, 38, 0],
            rotate: [0, -720, 0],
            scale: [1, 1.4, 1],
            x: [0, 32, 0],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.4
          }}
          className="absolute bottom-1/2 left-1/4 text-3xl opacity-12"
        >
          🎭
        </motion.div>
        <motion.div
          animate={{
            y: [0, -42, 0],
            x: [0, -38, 0],
            rotate: [0, 900, 0],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.1
          }}
          className="absolute top-3/5 right-1/3 text-2xl opacity-25"
        >
          💫
        </motion.div>
        <motion.div
          animate={{
            y: [0, 46, 0],
            rotate: [0, -1080, 0],
            x: [0, 42, 0],
          }}
          transition={{
            duration: 27,
            repeat: Infinity,
            ease: "linear",
            delay: 0.9
          }}
          className="absolute bottom-3/5 left-1/2 text-3xl opacity-10"
        >
          🎪
        </motion.div>
        <motion.div
          animate={{
            y: [0, -48, 0],
            x: [0, -40, 0],
            rotate: [0, 630, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.6
          }}
          className="absolute top-2/5 right-1/5 text-2xl opacity-13"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{
            y: [0, 44, 0],
            rotate: [0, -810, 0],
            scale: [1, 0.8, 1],
            x: [0, -36, 0],
          }}
          transition={{
            duration: 29,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.9
          }}
          className="absolute bottom-2/5 left-3/5 text-3xl opacity-11"
        >
          🧠
        </motion.div>
        <motion.div
          animate={{
            y: [0, -52, 0],
            x: [0, 48, 0],
            rotate: [0, 990, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
            delay: 1.4
          }}
          className="absolute top-1/3 left-2/5 text-2xl opacity-9"
        >
          💎
        </motion.div>

        {/* Mega Magical Objects */}
        <motion.div
          animate={{
            y: [0, -60, 0],
            x: [0, 55, 0],
            rotate: [0, 1440, 0],
            scale: [1, 2, 1],
          }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.1
          }}
          className="absolute top-1/10 left-1/6 text-5xl opacity-25"
        >
          🎭
        </motion.div>
        <motion.div
          animate={{
            y: [0, 58, 0],
            rotate: [0, -1260, 0],
            scale: [1, 0.4, 1],
            x: [0, -50, 0],
          }}
          transition={{
            duration: 34,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.1
          }}
          className="absolute bottom-1/5 right-1/6 text-4xl opacity-25"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{
            y: [0, -55, 0],
            x: [0, -45, 0],
            rotate: [0, 1170, 0],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 31,
            repeat: Infinity,
            ease: "linear",
            delay: 2.3
          }}
          className="absolute top-1/6 right-1/4 text-3xl opacity-25"
        >
          🌟
        </motion.div>
        <motion.div
          animate={{
            y: [0, 52, 0],
            rotate: [0, -990, 0],
            scale: [1, 1.6, 1],
            x: [0, 48, 0],
          }}
          transition={{
            duration: 33,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.7
          }}
          className="absolute bottom-1/3 left-1/5 text-4xl opacity-25"
        >
          💫
        </motion.div>
        <motion.div
          animate={{
            y: [0, -58, 0],
            x: [0, 52, 0],
            rotate: [0, 1350, 0],
            scale: [1, 0.5, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.9
          }}
          className="absolute top-2/5 left-3/5 text-2xl opacity-25"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{
            y: [0, 56, 0],
            rotate: [0, -1440, 0],
            x: [0, -48, 0],
            scale: [1, 1.7, 1],
          }}
          transition={{
            duration: 36,
            repeat: Infinity,
            ease: "linear",
            delay: 0.7
          }}
          className="absolute bottom-2/5 right-2/5 text-3xl opacity-25"
        >
          🧠
        </motion.div>
        <motion.div
          animate={{
            y: [0, -54, 0],
            x: [0, -55, 0],
            rotate: [0, 1530, 0],
          }}
          transition={{
            duration: 37,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.9
          }}
          className="absolute top-3/5 right-1/5 text-4xl opacity-25"
        >
          💎
        </motion.div>
        <motion.div
          animate={{
            y: [0, 60, 0],
            rotate: [0, -1170, 0],
            scale: [1, 0.6, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.3
          }}
          className="absolute bottom-1/4 left-2/5 text-3xl opacity-25"
        >
          🎪
        </motion.div>
        <motion.div
          animate={{
            y: [0, -62, 0],
            x: [0, 58, 0],
            rotate: [0, 1620, 0],
            scale: [1, 1.9, 1],
          }}
          transition={{
            duration: 39,
            repeat: Infinity,
            ease: "linear",
            delay: 1.6
          }}
          className="absolute top-1/4 left-4/5 text-2xl opacity-25"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{
            y: [0, 64, 0],
            rotate: [0, -1350, 0],
            x: [0, -52, 0],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.1
          }}
          className="absolute bottom-1/6 right-3/5 text-4xl opacity-25"
        >
          🌈
        </motion.div>

        {/* New Academic-Themed Animated Emojis with Varied Patterns */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            scale: [1, 1.3, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute top-1/4 left-1/6 text-3xl opacity-25"
        >
          📖
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -90, 90, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2
          }}
          className="absolute bottom-1/3 right-1/4 text-2xl opacity-30"
        >
          🖊️
        </motion.div>
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, -20, 0],
            rotate: [0, 360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.0
          }}
          className="absolute top-2/3 left-1/3 text-3xl opacity-20"
        >
          🎒
        </motion.div>
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, 180, 0],
            scale: [1, 0.9, 1],
            x: [0, 18, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.8
          }}
          className="absolute bottom-1/4 left-2/3 text-2xl opacity-25"
        >
          📝
        </motion.div>
        <motion.div
          animate={{
            y: [0, -35, 0],
            x: [0, 22, 0],
            rotate: [0, -270, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.5
          }}
          className="absolute top-1/3 right-1/6 text-3xl opacity-18"
        >
          🧮
        </motion.div>
        <motion.div
          animate={{
            y: [0, 28, 0],
            rotate: [0, 90, -90, 0],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.2
          }}
          className="absolute bottom-2/3 right-1/3 text-2xl opacity-22"
        >
          🔬
        </motion.div>
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, -25, 0],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8
          }}
          className="absolute top-3/4 left-1/5 text-3xl opacity-20"
        >
          🧪
        </motion.div>
        <motion.div
          animate={{
            y: [0, 32, 0],
            rotate: [0, -180, 0],
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute bottom-1/5 right-2/5 text-2xl opacity-25"
        >
          📐
        </motion.div>
        <motion.div
          animate={{
            y: [0, -28, 0],
            x: [0, 30, 0],
            rotate: [0, 270, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.3
          }}
          className="absolute top-1/5 right-1/4 text-3xl opacity-18"
        >
          🧲
        </motion.div>
        <motion.div
          animate={{
            y: [0, 35, 0],
            rotate: [0, 180, 0],
            x: [0, -18, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.0
          }}
          className="absolute bottom-3/5 left-1/4 text-2xl opacity-20"
        >
          🌍
        </motion.div>
        <motion.div
          animate={{
            y: [0, -45, 0],
            x: [0, 25, 0],
            rotate: [0, -360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.8
          }}
          className="absolute top-2/5 left-3/5 text-3xl opacity-25"
        >
          🧬
        </motion.div>
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, 90, -90, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.5
          }}
          className="absolute bottom-1/4 right-1/5 text-2xl opacity-22"
        >
          📊
        </motion.div>
        <motion.div
          animate={{
            y: [0, -38, 0],
            x: [0, -22, 0],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.0
          }}
          className="absolute top-1/6 right-2/5 text-3xl opacity-20"
        >
          🧠
        </motion.div>
        <motion.div
          animate={{
            y: [0, 42, 0],
            rotate: [0, -180, 0],
            scale: [1, 1.2, 1],
            x: [0, 28, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5
          }}
          className="absolute bottom-2/5 left-1/6 text-2xl opacity-25"
        >
          💡
        </motion.div>
        <motion.div
          animate={{
            y: [0, -50, 0],
            x: [0, 35, 0],
            rotate: [0, 270, 0],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: 21,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.3
          }}
          className="absolute top-3/5 right-1/3 text-3xl opacity-18"
        >
          🎯
        </motion.div>
        <motion.div
          animate={{
            y: [0, 48, 0],
            rotate: [0, 180, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.0
          }}
          className="absolute bottom-1/3 right-1/6 text-2xl opacity-20"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{
            y: [0, -55, 0],
            x: [0, -40, 0],
            rotate: [0, -360, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7
          }}
          className="absolute top-1/4 left-4/5 text-3xl opacity-15"
        >
          🌟
        </motion.div>
        <motion.div
          animate={{
            y: [0, 52, 0],
            rotate: [0, 90, -90, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.8
          }}
          className="absolute bottom-1/6 left-3/5 text-2xl opacity-22"
        >
          💫
        </motion.div>
        <motion.div
          animate={{
            y: [0, -60, 0],
            x: [0, 45, 0],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.6
          }}
          className="absolute top-2/3 right-1/5 text-3xl opacity-20"
        >
          🎓
        </motion.div>
        <motion.div
          animate={{
            y: [0, 58, 0],
            rotate: [0, -180, 0],
            scale: [1, 1.1, 1],
            x: [0, -35, 0],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.4
          }}
          className="absolute bottom-1/5 right-3/5 text-2xl opacity-25"
        >
          📚
        </motion.div>
        <motion.div
          animate={{
            y: [0, -48, 0],
            x: [0, 32, 0],
            rotate: [0, 270, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 27,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4.1
          }}
          className="absolute top-1/5 left-2/5 text-3xl opacity-18"
        >
          🧪
        </motion.div>
        <motion.div
          animate={{
            y: [0, 55, 0],
            rotate: [0, 180, 0],
            x: [0, 38, 0],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.9
          }}
          className="absolute bottom-3/5 left-1/3 text-2xl opacity-20"
        >
          🔭
        </motion.div>
        <motion.div
          animate={{
            y: [0, -62, 0],
            x: [0, -42, 0],
            rotate: [0, -360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 29,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.7
          }}
          className="absolute top-3/4 right-2/5 text-3xl opacity-15"
        >
          🧬
        </motion.div>
        <motion.div
          animate={{
            y: [0, 60, 0],
            rotate: [0, 90, -90, 0],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.4
          }}
          className="absolute bottom-1/4 right-1/4 text-2xl opacity-22"
        >
          📈
        </motion.div>
      </div>

      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-8 relative z-10">
        <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Left Side - Branding (60%) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 flex flex-col justify-center text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-4 mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-500 shadow-2xl"
              >
                <GraduationCap className="h-8 w-8 text-white" />
              </motion.div>
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="font-display text-4xl font-bold bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent"
                >
                  AttendIQ
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-indigo-200 font-medium"
                >
                  Smart Attendance Management
                </motion.p>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent"
            >
              Welcome Back 👋
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="text-xl font-medium leading-relaxed"
            >
              Sign in to manage your attendance, schedule, and academic life.
            </motion.p>
          </motion.div>

          {/* Right Side - Sign-in Card (40%) */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="lg:col-span-2 flex items-center"
          >
            <Card className="w-full bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl rounded-3xl">
              <CardContent className="p-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-center mb-8"
                >
                  <h3 className="font-display text-3xl font-bold mb-2 bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent">
                    Sign In Securely
                  </h3>
                  <p className="text-sm text-indigo-200">
                    Access your AttendIQ dashboard
                  </p>
                </motion.div>

                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                >
                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                  >
                    <motion.label
                      className="block text-sm font-semibold text-white"
                      whileHover={{ scale: 1.02 }}
                    >
                      Email Address
                    </motion.label>
                    <div className="relative">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-300" />
                        <input
                          id="email"
                          type="email"
                          placeholder="you@institution.edu"
                          className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.4 }}
                  >
                    <motion.label
                      className="block text-sm font-semibold text-white"
                      whileHover={{ scale: 1.02 }}
                    >
                      Password
                    </motion.label>
                    <div className="relative">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-300" />
                        <input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center justify-between text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1.6 }}
                  >
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link to="/forgot-password" className="text-indigo-200 hover:text-white transition-colors">
                        Forgot password?
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link to="/help" className="text-indigo-200 hover:text-white transition-colors">
                        Having trouble signing in?
                      </Link>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing In...' : 'Sign In Securely'}
                    </Button>
                  </motion.div>
                </motion.form>

                {/* Role Selection */}
                <div className="mt-8">
                  <p className="text-center text-sm font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    Quick Access - Choose Your Role
                  </p>
                  <div className="grid gap-3">
                    {demoAccounts.map((account) => {
                      const getIcon = (role: string) => {
                        switch (role) {
                          case 'Student':
                            return <BookOpen className="w-5 h-5" />;
                          case 'Faculty':
                            return <Users className="w-5 h-5" />;
                          case 'Admin':
                            return <Shield className="w-5 h-5" />;
                          default:
                            return <Users className="w-5 h-5" />;
                        }
                      };

                      const getColor = (role: string) => {
                        switch (role) {
                          case 'Student':
                            return 'from-blue-500 to-cyan-500';
                          case 'Faculty':
                            return 'from-purple-500 to-pink-500';
                          case 'Admin':
                            return 'from-indigo-500 to-purple-500';
                          default:
                            return 'from-gray-500 to-gray-600';
                        }
                      };

                      return (
                        <button
                          key={account.role}
                          className={`w-full p-4 bg-gradient-to-r ${getColor(account.role)} hover:opacity-90 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-4`}
                          onClick={async () => {
                            setEmail(account.email);
                            setPassword(account.password);
                            setIsLoading(true);
                            const success = await login(account.email, account.password);
                            if (success) {
                              toast({
                                title: 'Welcome back!',
                                description: `Successfully logged in as ${account.role}.`,
                              });
                              setTimeout(() => navigate('/dashboard'), 100);
                            } else {
                              toast({
                                title: 'Login Failed',
                                description: 'Invalid email or password.',
                                variant: 'destructive',
                              });
                            }
                            setIsLoading(false);
                          }}
                          disabled={isLoading}
                        >
                          <div className="flex-shrink-0">
                            {getIcon(account.role)}
                          </div>
                          <div className="text-left flex-1">
                            <div className="font-bold text-lg">{account.role}</div>
                            <div className="text-sm opacity-90">{account.email}</div>
                          </div>
                          <div className="flex-shrink-0">
                            <div className="w-2 h-2 bg-white rounded-full opacity-60"></div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-xs text-indigo-200">
                    © 2026 AttendIQ. Smart Attendance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
