import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote, Building2 } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const defaultTestimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStartup Inc.',
    content: 'AkashTech transformed our digital presence completely. Their web development expertise and attention to detail exceeded all our expectations. The team delivered on time and the results speak for themselves.',
    rating: 5,
    initials: 'SJ',
    emoji: '🚀',
  },
  {
    name: 'Michael Chen',
    role: 'Founder',
    company: 'DataFlow Solutions',
    content: 'The team delivered our mobile app ahead of schedule with outstanding quality. Their communication throughout the project was exceptional. We saw a 150% increase in user engagement.',
    rating: 5,
    initials: 'MC',
    emoji: '📱',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'CloudBase Systems',
    content: 'Their eCommerce platform doubled our online sales within 3 months. The custom features they built are exactly what we needed. Highly recommend their services!',
    rating: 5,
    initials: 'ER',
    emoji: '💰',
  },
  {
    name: 'David Kim',
    role: 'CTO',
    company: 'AI Solutions Corp',
    content: "AkashTech's cloud solutions helped us scale our infrastructure seamlessly. Their DevOps expertise is world-class and their support team is always available when we need them.",
    rating: 5,
    initials: 'DK',
    emoji: '☁️',
  },
];

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  initials: string;
  emoji?: string;
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const emojis = ['🚀', '📱', '💰', '☁️', '⭐', '🎯'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="glass-card p-6 sm:p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 h-full flex flex-col group card-shine overflow-hidden"
    >
      {/* Hover gradient */}
      <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />

      {/* Header */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <Quote className="w-10 h-10 text-primary/20 group-hover:text-primary/40 transition-colors duration-300" />
          </motion.div>
          <motion.span
            className="text-xl"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
          >
            {testimonial.emoji || emojis[index % emojis.length]}
          </motion.span>
        </div>
        
        {/* Rating */}
        <div className="flex gap-0.5">
          {[...Array(testimonial.rating)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <Star className="w-4 h-4 text-primary fill-primary" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Content */}
      <p className="text-muted-foreground leading-relaxed flex-grow mb-6 group-hover:text-foreground/80 transition-colors duration-300 relative z-10">
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-border/50 relative z-10">
        <motion.div 
          className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span className="text-sm font-bold text-primary-foreground">{testimonial.initials}</span>
        </motion.div>
        <div className="flex-1">
          <p className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {testimonial.name}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{testimonial.role}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <div className="flex items-center gap-1">
              <Building2 size={12} />
              <span>{testimonial.company}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });
  const { settings } = useSiteSettings();

  const testimonials = settings.testimonials.length > 0 ? settings.testimonials : defaultTestimonials;

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background */}
      <motion.div 
        className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 animate-morph"
        animate={{ x: [-20, 20, -20], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 animate-morph"
        animate={{ x: [20, -20, 20], scale: [1.1, 1, 1.1] }}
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
            💬 Customer Reviews
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">What Our </span>
            <span className="gradient-text-animated">Clients Say</span>
            <span className="ml-2">❤️</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say about working with {settings.company_name} 🌟
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
