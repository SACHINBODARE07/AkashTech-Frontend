import { motion } from 'framer-motion';
import { 
  Smartphone, 
  Globe, 
  Database, 
  Cloud, 
  Code2, 
  Layers,
  Cpu,
  Zap
} from 'lucide-react';

const techIcons = [
  { Icon: Globe, position: 'top-20 left-[10%]', delay: 0, size: 28 },
  { Icon: Smartphone, position: 'top-32 right-[15%]', delay: 0.2, size: 24 },
  { Icon: Database, position: 'top-[40%] left-[5%]', delay: 0.4, size: 26 },
  { Icon: Cloud, position: 'top-[30%] right-[8%]', delay: 0.6, size: 30 },
  { Icon: Code2, position: 'bottom-[35%] left-[12%]', delay: 0.8, size: 24 },
  { Icon: Layers, position: 'bottom-[40%] right-[10%]', delay: 1, size: 26 },
  { Icon: Cpu, position: 'bottom-[25%] left-[8%]', delay: 1.2, size: 28 },
  { Icon: Zap, position: 'top-[25%] left-[20%]', delay: 1.4, size: 22 },
];

export default function FloatingTechIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {techIcons.map(({ Icon, position, delay, size }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            delay: delay + 0.5, 
            duration: 0.5, 
            ease: [0.4, 0, 0.2, 1] 
          }}
        >
          <motion.div
            className="relative"
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ 
              duration: 4 + index * 0.5, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
          >
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                delay: index * 0.2 
              }}
            />
            
            {/* Icon container with glassmorphism */}
            <motion.div
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-card flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/10"
              whileHover={{ scale: 1.2 }}
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--secondary) / 0.05))',
              }}
            >
              <Icon 
                size={size} 
                className="text-primary/80" 
                strokeWidth={1.5}
              />
              
              {/* Orbiting dot */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50"
                animate={{ 
                  rotate: 360,
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: 'linear' 
                }}
                style={{
                  transformOrigin: 'center',
                  left: '50%',
                  top: '-4px',
                  marginLeft: '-4px',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
