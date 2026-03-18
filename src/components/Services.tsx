import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Globe, 
  Smartphone, 
  Cloud, 
  Brain, 
  Shield, 
  Rocket,
  ArrowUpRight,
  LucideIcon
} from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const iconMap: Record<string, LucideIcon> = {
  Globe, Smartphone, Cloud, Brain, Shield, Rocket,
};

const emojiMap: Record<string, string> = {
  'Web Development': '🌐',
  'App Development': '📱',
  'Custom Software': '🧠',
  'eCommerce Platforms': '🛒',
  'UI/UX Design': '🎨',
  'Cloud & DevOps': '☁️',
};
const defaultServices = [
  {
    icon: Brain,
    title: 'AI Solutions',
    description: 'Custom AI-powered applications including chatbots, recommendation engines, and automation tools using modern AI/ML technologies.',
    gradient: 'from-primary to-secondary',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, scalable web apps using React, Next.js, and high-performance architectures.',
    gradient: 'from-secondary to-accent',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Cross-platform mobile apps with smooth UI/UX using React Native and Flutter.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'CI/CD pipelines, cloud deployment, and scalable infrastructure on AWS, Azure, and GCP.',
    gradient: 'from-accent to-primary',
  },
  {
    icon: Shield,
    title: 'UI/UX Design',
    description: 'Clean, user-friendly interfaces focused on conversions and engagement.',
    gradient: 'from-secondary to-primary',
  },
  {
    icon: Rocket,
    title: 'SaaS Development',
    description: 'End-to-end SaaS platforms with authentication, billing, dashboards, and APIs.',
    gradient: 'from-primary to-secondary',
  },
];

const gradients = [
  'from-primary to-secondary',
  'from-secondary to-accent',
  'from-primary to-accent',
  'from-accent to-primary',
  'from-secondary to-primary',
  'from-primary to-secondary',
];

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const emoji = emojiMap[service.title] || '⚡';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -12, transition: { duration: 0.3, ease: 'easeOut' } }}
      className="group relative"
    >
      <div className="glass-card p-6 sm:p-8 h-full rounded-2xl border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden card-shine">
        {/* Gradient Background on Hover */}
        <motion.div 
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500`}
          initial={false}
        />
        
        {/* Floating emoji */}
        <motion.span
          className="absolute top-4 right-4 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {emoji}
        </motion.span>

        {/* Icon */}
        <motion.div 
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg relative`}
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <service.icon className="text-primary-foreground" size={28} />
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/50 to-accent/50"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Content */}
        <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:gradient-text transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Learn More Link */}
        <motion.div 
          className="flex items-center text-primary font-medium"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More</span>
          <motion.span
            className="ml-1 opacity-0 group-hover:opacity-100"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowUpRight size={16} />
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });
  const { settings } = useSiteSettings();

  const services: ServiceItem[] = settings.services.length > 0
    ? settings.services.map((s, i) => ({
        icon: iconMap[s.icon] || Globe,
        title: s.title,
        description: s.description,
        gradient: gradients[i % gradients.length],
      }))
    : defaultServices;

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-morph"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-morph"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span 
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            ⚙️ Our Services
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">World-Class </span>
            <span className="gradient-text-animated">Digital Products</span>
            <span className="ml-2">🔮</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer comprehensive technology services tailored to meet your unique business needs and accelerate your digital transformation 🚀
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
