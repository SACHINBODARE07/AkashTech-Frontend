import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Users, Briefcase, Award, Clock, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Scene3D from './Scene3D';
import FloatingTechIcons from './FloatingTechIcons';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export default function Hero() {
  const { settings } = useSiteSettings();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: settings.stats.clients, label: 'Happy Clients', icon: Users, emoji: '🎯' },
    { value: settings.stats.products, label: 'Products', icon: Briefcase, emoji: '🚀' },
    { value: settings.stats.experience, label: 'Years Experience', icon: Award, emoji: '⭐' },
    { value: '24/7', label: 'Support', icon: Clock, emoji: '💬' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D Background */}
      <Scene3D />
      
      {/* Floating Tech Icons */}
      <FloatingTechIcons />
      
      {/* Animated Gradient Orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-morph"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3], x: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px] animate-morph"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full bg-secondary/8 blur-[80px]"
        animate={{ scale: [1, 1.4, 1], x: [-30, 30, -30] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card mb-6 cursor-pointer card-shine border border-primary/20"
            >
              <motion.span 
                className="text-lg"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨
              </motion.span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {settings.hero_badge}
              </span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🔥
              </motion.span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-foreground">AkashTech</span>
              <br />
              <motion.span 
                className="gradient-text-animated inline-block"
                style={{ backgroundSize: '200% 200%' }}
              >
                {settings.hero_title}
              </motion.span>
              <motion.span
                className="inline-block ml-2"
                animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                💡
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {settings.hero_subtitle} 🌍
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground px-8 py-6 text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 rounded-xl btn-ripple"
                  onClick={() => scrollToSection('#services')}
                >
                  <span className="relative z-10 flex items-center">
                    🚀 Get Started
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2" size={20} />
                    </motion.span>
                  </span>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300 rounded-xl card-shine"
                  onClick={() => scrollToSection('#products')}
                >
                  ⚡ View Products
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-3 mt-8 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {['🧑‍💻', '👩‍💻', '👨‍💻', '🧑‍🔬'].map((emoji, i) => (
                  <motion.div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border-2 border-background text-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.1 }}
                  >
                    {emoji}
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                {settings.stats.clients} happy clients
              </span>
            </motion.div>
          </div>

          {/* Right Content - Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            {/* Main Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute top-0 right-0 glass-card p-6 rounded-2xl shadow-xl max-w-xs z-20 card-shine"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-3">
                  {['🎯', '💎', '🏆'].map((emoji, i) => (
                    <motion.div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg border-2 border-background"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </div>
                <div>
                  <motion.p 
                    className="text-2xl font-bold gradient-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    {settings.stats.clients}
                  </motion.p>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Successful transactions ✅</span>
              </div>
            </motion.div>

            {/* Products Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute top-1/3 left-0 glass-card p-5 rounded-2xl shadow-xl z-10 card-shine"
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl"
                  whileHover={{ rotate: 10 }}
                >
                  📦
                </motion.div>
                <div>
                  <p className="text-2xl font-bold gradient-text">{settings.stats.products}</p>
                  <p className="text-sm text-muted-foreground">Products</p>
                </div>
              </div>
            </motion.div>

            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute bottom-1/4 right-10 glass-card p-5 rounded-2xl shadow-xl z-30 card-shine"
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-2xl"
                  whileHover={{ rotate: 10 }}
                >
                  🏅
                </motion.div>
                <div>
                  <p className="text-2xl font-bold gradient-text">{settings.stats.experience}</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </motion.div>

            {/* Support Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute bottom-0 left-1/4 glass-card p-5 rounded-2xl shadow-xl card-shine"
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-2xl"
                  whileHover={{ rotate: 10 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💬
                </motion.div>
                <div>
                  <p className="text-2xl font-bold gradient-text">24/7</p>
                  <p className="text-sm text-muted-foreground">Support Available</p>
                </div>
              </div>
            </motion.div>

            {/* Team Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute top-1/2 right-1/4 glass-card p-5 rounded-2xl shadow-xl z-20 card-shine"
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl"
                  whileHover={{ rotate: 10 }}
                >
                  👥
                </motion.div>
                <div>
                  <p className="text-2xl font-bold gradient-text">{settings.stats.team_members}</p>
                  <p className="text-sm text-muted-foreground">Team Members</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative gradient */}
            <motion.div 
              className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 lg:hidden"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="glass-card p-4 rounded-xl text-center group cursor-pointer card-shine"
            >
              <span className="text-2xl block mb-1">{stat.emoji}</span>
              <div className="font-display text-xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2 backdrop-blur-sm cursor-pointer hover:border-primary transition-colors duration-300 glow-effect"
          onClick={() => scrollToSection('#services')}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
