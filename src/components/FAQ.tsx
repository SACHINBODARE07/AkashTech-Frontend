import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const defaultFaqs = [
  {
    question: 'What services does AkashTech offer?',
    answer: 'We offer a comprehensive range of technology services including web development, mobile app development, SEO optimization, business promotion, client acquisition strategies, and cloud/DevOps solutions. Our goal is to be your complete technology partner.',
    emoji: '⚙️',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while a complex web application could take 3-6 months. We provide detailed timelines during our discovery phase and keep you updated throughout the project.',
    emoji: '⏱️',
  },
  {
    question: 'What technologies do you specialize in?',
    answer: 'We specialize in modern technologies including React, Next.js, Node.js, React Native, Flutter, Python, AWS, Google Cloud, and more. We choose the best technology stack based on your specific project requirements.',
    emoji: '💻',
  },
  {
    question: 'Do you provide ongoing support after project completion?',
    answer: 'Absolutely! We offer various support and maintenance packages to ensure your project continues to perform optimally. This includes bug fixes, security updates, feature enhancements, and 24/7 monitoring options.',
    emoji: '🛡️',
  },
  {
    question: 'How do you handle project pricing?',
    answer: 'We offer flexible pricing models including fixed-price projects, hourly rates, and retainer agreements. After our initial consultation, we provide a detailed proposal with transparent pricing based on your specific requirements.',
    emoji: '💰',
  },
  {
    question: 'Can you work with existing codebases?',
    answer: 'Yes, we frequently work with existing projects. Our team can audit your current codebase, suggest improvements, and seamlessly integrate new features or perform complete overhauls as needed.',
    emoji: '🔧',
  },
];

interface FAQItem {
  question: string;
  answer: string;
  emoji?: string;
}

function FAQItemComponent({ faq, index }: { faq: FAQItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const emojis = ['⚙️', '⏱️', '💻', '🛡️', '💰', '🔧'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      className="border-b border-border/30 last:border-b-0"
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 sm:py-6 flex items-center justify-between text-left group"
        whileHover={{ x: 5 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center gap-3 pr-4">
          <motion.span
            className="text-xl"
            animate={isOpen ? { rotate: [0, 15, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            {faq.emoji || emojis[index % emojis.length]}
          </motion.span>
          <span className="font-display text-base sm:text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300">
            {faq.question}
          </span>
        </div>
        <motion.div 
          className={`flex-shrink-0 w-8 h-8 rounded-full glass-card flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground' : 'group-hover:bg-primary/10'}`}
          whileHover={{ scale: 1.1 }}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </motion.div>
      </motion.button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <motion.p 
              className="pb-5 sm:pb-6 text-muted-foreground leading-relaxed pr-12 pl-10"
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {faq.answer}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });
  const { settings } = useSiteSettings();

  const faqs = settings.faqs.length > 0 ? settings.faqs : defaultFaqs;

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background */}
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-radial from-accent/10 to-transparent blur-3xl animate-morph"
        animate={{ scale: [1, 1.2, 1], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, x: -30 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="lg:col-span-2"
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              ❓ FAQ
            </motion.span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-foreground">Frequently Asked </span>
              <span className="gradient-text-animated">Questions</span>
              <span className="ml-2">🤔</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Have questions? We've got answers. If you can't find what you're looking for, feel free to reach out to us 💬
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group"
              whileHover={{ x: 5 }}
            >
              📩 Contact us for more questions
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronDown className="rotate-[-90deg]" size={16} />
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Right Column - FAQ Items */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8 border border-border/50 hover:border-primary/20 transition-all duration-500">
              {faqs.map((faq, index) => (
                <FAQItemComponent key={faq.question} faq={faq} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
