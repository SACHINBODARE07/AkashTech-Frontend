import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const technologies = [
  { name: 'React', icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
  { name: 'Next.js', icon: '▲', color: 'from-gray-600 to-gray-800' },
  { name: 'TypeScript', icon: '📘', color: 'from-blue-500 to-blue-600' },
  { name: 'Node.js', icon: '🟢', color: 'from-green-500 to-green-600' },
  { name: 'Python', icon: '🐍', color: 'from-yellow-400 to-blue-500' },
  { name: 'Flutter', icon: '💙', color: 'from-cyan-400 to-blue-400' },
  { name: 'React Native', icon: '📱', color: 'from-cyan-500 to-blue-500' },
  { name: 'PostgreSQL', icon: '🐘', color: 'from-blue-600 to-blue-700' },
  { name: 'MongoDB', icon: '🍃', color: 'from-green-500 to-green-600' },
  { name: 'AWS', icon: '☁️', color: 'from-orange-400 to-orange-500' },
  { name: 'Docker', icon: '🐳', color: 'from-blue-400 to-blue-500' },
  { name: 'Firebase', icon: '🔥', color: 'from-yellow-400 to-orange-500' },
  { name: 'GraphQL', icon: '◈', color: 'from-pink-500 to-pink-600' },
  { name: 'Tailwind', icon: '💨', color: 'from-cyan-400 to-cyan-500' },
  { name: 'Vue.js', icon: '💚', color: 'from-green-400 to-green-500' },
  { name: 'Laravel', icon: '🔺', color: 'from-red-500 to-red-600' },
  { name: 'Figma', icon: '🎨', color: 'from-purple-500 to-pink-500' },
  { name: 'Kubernetes', icon: '☸️', color: 'from-blue-500 to-blue-600' },
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden bg-muted/30">
      {/* Background gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <motion.span 
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            🛠️ Our Tech Stack
          </motion.span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            <span className="text-foreground">Technologies We </span>
            <span className="gradient-text-animated">Master</span>
            <span className="ml-2">⚡</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We leverage cutting-edge technologies to build scalable, high-performance solutions 🏗️
          </p>
        </motion.div>

        {/* Infinite Scroll Container - Row 1 */}
        <div className="relative overflow-hidden mb-4">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted/30 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted/30 to-transparent z-10" />
          
          <div className="flex animate-scroll">
            {[...technologies.slice(0, 9), ...technologies.slice(0, 9)].map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: (index % 9) * 0.05, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ scale: 1.12, y: -5 }}
                className="flex-shrink-0 mx-3"
              >
                <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-3 group hover:border-primary/50 transition-all duration-300 cursor-pointer card-shine overflow-hidden">
                  <motion.span 
                    className="text-2xl"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {tech.icon}
                  </motion.span>
                  <span className="font-medium text-foreground whitespace-nowrap group-hover:text-primary transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Infinite Scroll Container - Row 2 (Reverse) */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted/30 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted/30 to-transparent z-10" />
          
          <div className="flex animate-scroll-reverse">
            {[...technologies.slice(9), ...technologies.slice(9)].map((tech, index) => (
              <motion.div
                key={`${tech.name}-reverse-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: (index % 9) * 0.05, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ scale: 1.12, y: -5 }}
                className="flex-shrink-0 mx-3"
              >
                <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-3 group hover:border-primary/50 transition-all duration-300 cursor-pointer card-shine overflow-hidden">
                  <motion.span 
                    className="text-2xl"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {tech.icon}
                  </motion.span>
                  <span className="font-medium text-foreground whitespace-nowrap group-hover:text-primary transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
