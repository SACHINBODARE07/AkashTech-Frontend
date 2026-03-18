import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const defaultClients = [
  { name: 'Microsoft', logo: 'MS' },
  { name: 'Google', logo: 'G' },
  { name: 'Amazon', logo: 'AM' },
  { name: 'Meta', logo: 'M' },
  { name: 'Netflix', logo: 'N' },
  { name: 'Spotify', logo: 'SP' },
  { name: 'Airbnb', logo: 'AB' },
  { name: 'Stripe', logo: 'ST' },
  { name: 'Shopify', logo: 'SH' },
  { name: 'Slack', logo: 'SL' },
  { name: 'Zoom', logo: 'Z' },
  { name: 'Uber', logo: 'UB' },
];

export default function Clients() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { settings } = useSiteSettings();

  const clients = settings.clients_list.length > 0 ? settings.clients_list : defaultClients;

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden border-y border-border/20 bg-muted/20">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-accent/3"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <motion.span 
            className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center justify-center gap-2"
            whileHover={{ letterSpacing: '0.15em' }}
            transition={{ duration: 0.3 }}
          >
            🤝 Trusted by {settings.stats.clients} Companies Worldwide 🌍
          </motion.span>
        </motion.div>

        {/* Infinite Scroll Container */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          
          <div className="flex animate-scroll">
            {[...clients, ...clients].map((client, index) => (
              <motion.div
                key={`${client.name}-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: (index % 12) * 0.03, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ scale: 1.12, y: -5 }}
                className="flex-shrink-0 mx-4 sm:mx-6"
              >
                <div className="glass-card w-28 h-28 sm:w-36 sm:h-36 rounded-2xl flex items-center justify-center group hover:border-primary/50 transition-all duration-300 cursor-pointer card-shine overflow-hidden">
                <div className="text-center flex flex-col items-center justify-center">
                    {client.logo && (client.logo.startsWith('http') || client.logo.startsWith('/')) ? (
                      <img 
                        src={client.logo} 
                        alt={client.name} 
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-lg"
                      />
                    ) : (
                      <motion.div 
                        className="font-display text-2xl sm:text-3xl font-bold gradient-text"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        {client.logo}
                      </motion.div>
                    )}
                    <motion.p 
                      className="text-xs sm:text-sm text-muted-foreground mt-2 opacity-70 group-hover:opacity-100 transition-all duration-300"
                      initial={false}
                    >
                      {client.name}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
