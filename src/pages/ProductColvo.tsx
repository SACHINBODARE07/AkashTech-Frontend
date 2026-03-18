import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  ArrowLeft, 
  ExternalLink, 
  MessageSquare, 
  Video, 
  Users, 
  Shield, 
  Zap, 
  Globe,
  CheckCircle,
  Star,
  Smartphone,
  Monitor,
  Cloud
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Scene3D from '@/components/Scene3D';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: MessageSquare,
    title: 'Real-time Messaging',
    description: 'Instant communication with typing indicators, read receipts, and message reactions.',
  },
  {
    icon: Video,
    title: 'HD Video Conferencing',
    description: 'Crystal-clear video calls with screen sharing and virtual backgrounds.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Create channels, groups, and threads for organized team discussions.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'End-to-end encryption with SOC2 compliance and data protection.',
  },
  {
    icon: Cloud,
    title: 'Cloud Storage',
    description: 'Unlimited file sharing with automatic backup and version history.',
  },
  {
    icon: Zap,
    title: 'Instant Sync',
    description: 'Real-time synchronization across all devices and platforms.',
  },
];

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50+', label: 'Integrations' },
  { value: '24/7', label: 'Support' },
];

const platforms = [
  { icon: Monitor, label: 'Web App' },
  { icon: Smartphone, label: 'iOS & Android' },
  { icon: Globe, label: 'Desktop Apps' },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 rounded-2xl hover:border-primary/30 transition-all duration-300 group"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function ProductColvo() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  return (
    <ThemeProvider>
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <Scene3D />
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px]" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              {/* Back Link */}
              <Link to="/#products">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 cursor-pointer"
                >
                  <ArrowLeft size={20} />
                  <span>Back to Products</span>
                </motion.div>
              </Link>

              {/* Product Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-6"
              >
                <Star className="w-4 h-4 text-cyan-400" fill="currentColor" />
                <span className="text-sm font-medium text-cyan-400">Featured Product</span>
              </motion.div>

              {/* Logo & Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/30">
                  <span className="text-4xl font-bold text-white">C</span>
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
                    Colvo
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl sm:text-2xl text-muted-foreground mb-4"
              >
                Modern Communication Platform
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
              >
                A next-generation communication and collaboration platform designed to streamline 
                team interactions, boost productivity, and bring your team closer together—no matter 
                where they are in the world.
              </motion.p>

              {/* Platform Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center gap-4 mb-8"
              >
                {platforms.map((platform, index) => (
                  <div
                    key={platform.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm"
                  >
                    <platform.icon className="w-4 h-4 text-cyan-400" />
                    <span className="text-muted-foreground">{platform.label}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a href="https://colvo.in" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-6 text-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                  >
                    Visit Colvo
                    <ExternalLink className="ml-2" size={20} />
                  </Button>
                </a>
                <Link to="/#contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-cyan-500/50 text-foreground hover:bg-cyan-500/10 px-8 py-6 text-lg"
                  >
                    Request Demo
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl text-center"
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-cyan-500/10 text-cyan-400 mb-4">
                Features
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                <span className="text-foreground">Everything You Need for </span>
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Seamless Communication
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Colvo brings together all the tools your team needs to communicate, 
                collaborate, and get work done efficiently.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 relative">
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-cyan-500/10 text-cyan-400 mb-4">
                  Why Choose Colvo?
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6 text-foreground">
                  Built for Modern Teams
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Colvo is designed from the ground up to meet the needs of distributed teams. 
                  Whether you're a startup or an enterprise, Colvo scales with your business.
                </p>
                
                <div className="space-y-4">
                  {[
                    'Reduce email overload by 80%',
                    'Increase team productivity by 40%',
                    'Seamless integration with 50+ tools',
                    'Enterprise-grade security and compliance',
                    'Dedicated customer success team',
                  ].map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="glass-card rounded-3xl p-8 border border-cyan-500/20">
                  <div className="aspect-video rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-blue-600/20 flex items-center justify-center">
                    <div className="text-center">
                      <Video className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                      <p className="text-muted-foreground">Interactive Demo Coming Soon</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 blur-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-cyan-500/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-cyan-500/5" />
              <div className="relative z-10">
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-foreground">
                  Ready to Transform Your Communication?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of teams already using Colvo to collaborate better and achieve more.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://colvo.in" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-6 text-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                    >
                      Get Started Free
                      <ExternalLink className="ml-2" size={20} />
                    </Button>
                  </a>
                  <Link to="/#contact">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-cyan-500/50 text-foreground hover:bg-cyan-500/10 px-8 py-6 text-lg"
                    >
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </ThemeProvider>
  );
}
