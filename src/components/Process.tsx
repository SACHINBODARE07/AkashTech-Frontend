import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquare, FileSearch, Palette, Code, Rocket, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Discovery',
    emoji: '🔍',
    description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultations.',
  },
  {
    icon: FileSearch,
    number: '02',
    title: 'Research & Planning',
    emoji: '📋',
    description: 'Our team conducts thorough market research and creates a comprehensive project roadmap with clear milestones.',
  },
  {
    icon: Palette,
    number: '03',
    title: 'Design',
    emoji: '🎨',
    description: 'We craft stunning UI/UX designs that align with your brand identity and provide exceptional user experiences.',
  },
  {
    icon: Code,
    number: '04',
    title: 'Development',
    emoji: '💻',
    description: 'Our expert developers bring designs to life using cutting-edge technologies and best coding practices.',
  },
  {
    icon: Rocket,
    number: '05',
    title: 'Testing & Launch',
    emoji: '🚀',
    description: 'Rigorous testing ensures quality before launch. We handle deployment and provide launch support.',
  },
  {
    icon: HeartHandshake,
    number: '06',
    title: 'Support & Growth',
    emoji: '🤝',
    description: "Our relationship doesn't end at launch. We provide ongoing support and help scale your success.",
  },
];

function ProcessStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="relative group"
    >
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 h-full card-shine overflow-hidden">
        {/* Hover gradient overlay */}
        <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />

        {/* Number Badge */}
        <motion.div 
          className="absolute -top-3 -right-3 w-14 h-14 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.15, rotate: 10 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span className="font-display text-sm font-bold text-primary-foreground">{step.number}</span>
        </motion.div>

        {/* Emoji */}
        <motion.span
          className="text-3xl block mb-4"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
        >
          {step.emoji}
        </motion.span>

        {/* Icon */}
        <motion.div 
          className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 relative"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <step.icon className="w-7 h-7 text-primary" />
        </motion.div>

        {/* Content */}
        <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {step.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed relative z-10">
          {step.description}
        </p>
      </div>

      {/* Connector Line */}
      {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
        <motion.div 
          className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-accent/50"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        />
      )}
    </motion.div>
  );
}

export default function Process() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-muted/20">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <motion.div 
        className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-radial from-primary/5 to-transparent blur-3xl animate-morph"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-gradient-radial from-accent/5 to-transparent blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <motion.span 
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            🔄 Our Process
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">How We </span>
            <span className="gradient-text-animated">Work</span>
            <span className="ml-2">✨</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our proven 6-step process ensures every project is delivered with excellence, on time, and within budget 📊
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <ProcessStep key={step.title} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
