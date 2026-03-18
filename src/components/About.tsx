import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Users, Award, Lightbulb, TrendingUp, Globe } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const values = [
  {
    icon: Target,
    title: 'Mission Driven',
    emoji: '🎯',
    description: 'Committed to delivering excellence in every project, focusing on solutions that create real impact.',
  },
  {
    icon: Users,
    title: 'Client First',
    emoji: '🤝',
    description: 'Your success is our priority. We build lasting partnerships through trust and transparency.',
  },
  {
    icon: Award,
    title: 'Quality Assured',
    emoji: '🏆',
    description: 'Every line of code, every design decision is crafted with precision and attention to detail.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Led',
    emoji: '💡',
    description: 'We stay ahead of technology trends to bring you the most advanced solutions.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { settings } = useSiteSettings();

  const achievements = [
    { value: settings.stats.clients, label: 'Happy Clients', icon: Users, emoji: '🎯' },
    { value: settings.stats.projects_delivered, label: 'Projects Delivered', icon: TrendingUp, emoji: '📊' },
    { value: settings.stats.countries_served, label: 'Countries Served', icon: Globe, emoji: '🌍' },
    { value: settings.stats.team_members, label: 'Team Members', icon: Award, emoji: '👥' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-morph"
        animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl animate-morph"
        animate={{ scale: [1.2, 1, 1.2], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              🏢 About {settings.company_name}
            </motion.span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-foreground">Building Tomorrow's </span>
              <span className="gradient-text-animated">Technology Today</span>
              <span className="ml-2">🌟</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                {settings.about_description}
              </p>
              <p className="leading-relaxed">
                {settings.about_description_2}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {achievements.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                  whileHover={{ scale: 1.08, y: -5 }}
                  className="glass-card p-4 rounded-xl text-center cursor-pointer card-shine overflow-hidden"
                >
                  <motion.span
                    className="text-2xl block mb-1"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {stat.emoji}
                  </motion.span>
                  <motion.div 
                    className="font-display text-xl sm:text-2xl font-bold gradient-text"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="glass-card p-6 rounded-xl border border-border hover:border-primary/30 transition-all duration-500 group card-shine overflow-hidden"
              >
                {/* Hover gradient */}
                <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
                
                <motion.span
                  className="text-3xl block mb-3 relative z-10"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                >
                  {value.emoji}
                </motion.span>
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 relative z-10"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  <value.icon className="text-primary" size={24} />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 relative z-10">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed relative z-10">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
