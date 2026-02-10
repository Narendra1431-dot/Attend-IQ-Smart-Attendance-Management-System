import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, QrCode, Shield, BarChart3, Zap, Users, Clock, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Index = () => {
  const features = [
    {
      icon: QrCode,
      title: 'QR-Based Attendance',
      description: 'Generate secure, time-bound QR codes for instant contactless check-in.',
    },
    {
      icon: Shield,
      title: 'Anti-Proxy Protection',
      description: 'Advanced validation prevents attendance fraud with time and session verification.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track attendance patterns with beautiful charts and detailed reports.',
    },
    {
      icon: Zap,
      title: 'Instant Processing',
      description: 'Mark attendance in seconds. No delays, no queues, no hassle.',
    },
    {
      icon: Users,
      title: 'Multi-Role Support',
      description: 'Separate dashboards for admins, faculty, and students.',
    },
    {
      icon: Clock,
      title: 'Automated Sessions',
      description: 'Sessions auto-expire with configurable duration and late marking.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary shadow-glow">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">AttendIQ</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/login">
              <Button variant="gradient">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 py-16 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
                <Zap className="mr-2 h-4 w-4" />
                Next-Generation Technology
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Smart Digital
              <span className="block text-gradient">Attendance System</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
            >
              A secure, scalable, and privacy-friendly attendance management solution 
              for modern educational institutions. No biometrics, no complexity—just 
              scan and go.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link to="/login">
                <Button variant="hero" size="xl">
                  Start Using AttendIQ
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="xl">
                Watch Demo
              </Button>
            </motion.div>
          </div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-16 max-w-5xl"
          >
            <div className="rounded-2xl border border-border bg-card p-2 shadow-2xl">
              <div className="flex gap-1.5 px-3 py-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-warning/60" />
                <div className="h-3 w-3 rounded-full bg-success/60" />
              </div>
              <div className="rounded-xl bg-gradient-to-br from-secondary/50 to-secondary p-8">
                <div className="grid gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Total Students', value: '156', color: 'bg-primary/10' },
                    { label: 'Sessions Today', value: '8', color: 'bg-info/10' },
                    { label: 'Attendance Rate', value: '87.5%', color: 'bg-success/10' },
                    { label: 'Active Now', value: '2', color: 'bg-warning/10' },
                  ].map((stat) => (
                    <Card key={stat.label} className={`p-4 ${stat.color}`}>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Everything You Need
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Built for modern institutions with enterprise-grade security and simplicity.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="elevated" className="h-full p-6 transition-all hover:shadow-xl">
                  <div className="rounded-xl bg-primary/10 p-3 w-fit">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl gradient-primary p-8 text-center shadow-glow sm:p-12"
          >
            <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to Transform Attendance?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
              Join institutions already using AttendIQ to streamline their attendance management.
            </p>
            <Link to="/login">
              <Button variant="secondary" size="xl" className="mt-8">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <span className="font-display font-semibold">AttendIQ</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 AttendIQ. Built for modern education.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
