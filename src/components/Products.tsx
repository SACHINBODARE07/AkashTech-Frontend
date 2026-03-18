import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Star, ArrowRight, ShoppingCart, Video, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Cell } from 'recharts';

const products = [
  {
    name: 'Colvo',
    tagline: 'AI Calling Agent Platform',
    description: 'An advanced AI-powered calling agent that automates customer calls, lead follow-ups, support interactions, and voice-based workflows. Perfect for sales teams, support centers, and automation-driven businesses.',
    icon: Cell,
    price: { regular: '$1', extended: '$99' },
    sales: '1,200+',
    rating: 4.9,
    gradient: 'from-primary via-primary to-secondary',
    popular: true,
    link: 'https://colvo.in',
    internalLink: '/products/colvo',
    domain: 'colvo.in',
    emoji: '📞',
  },
  {
    name: 'Studisky',
    tagline: 'School Management System',
    description: 'A complete school management solution with student records, attendance tracking, fee management, exams, and smart reporting. Designed for schools, colleges, and educational institutes.',
    icon: Globe,
    price: { regular: '$1', extended: '$99' },
    sales: '800+',
    rating: 4.8,
    gradient: 'from-secondary via-accent to-accent',
    popular: true,
    link: 'https://studisky.com',
    internalLink: '/products/studisky',
    domain: 'studisky.com',
    emoji: '🏫',
  },
];

type Product = typeof products[0];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className="relative group"
    >
      {/* Popular Badge */}
      {product.popular && (
        <motion.div 
          className="absolute -top-3 left-6 z-10"
          initial={{ opacity: 0, y: -10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <motion.div 
            className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-full text-xs font-medium text-primary-foreground shadow-lg"
            whileHover={{ scale: 1.1 }}
            animate={{ boxShadow: ['0 0 15px hsl(174 72% 56% / 0.3)', '0 0 25px hsl(174 72% 56% / 0.5)', '0 0 15px hsl(174 72% 56% / 0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Star size={12} fill="currentColor" />
            Best Seller 🔥
          </motion.div>
        </motion.div>
      )}

      <div className="glass-card rounded-2xl overflow-hidden h-full border border-border hover:border-primary/30 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 card-shine">
        {/* Gradient Header */}
        <div className={`h-2 bg-gradient-to-r ${product.gradient}`} />
        
        <div className="p-6 sm:p-8">
          {/* Product Icon & Rating */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div 
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg relative`}
                whileHover={{ scale: 1.15, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <product.icon className="text-primary-foreground" size={28} />
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/50 to-accent/50"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <motion.span
                className="text-3xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {product.emoji}
              </motion.span>
            </div>
            <div className="flex items-center gap-1 text-sm glass-card px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="font-medium text-foreground">{product.rating}</span>
              <span className="text-muted-foreground">({product.sales})</span>
            </div>
          </div>

          {/* Product Name & Domain */}
          <h3 className="font-display text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-4">
            <p className="text-primary font-medium">
              {product.tagline}
            </p>
            <motion.a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Globe size={10} />
              {product.domain}
            </motion.a>
          </div>
          {/* Description */}
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Pricing */}
          <div className="flex items-center gap-4 mb-6 p-4 rounded-xl bg-muted/50 border border-border/50">
            <div className="flex-1 text-center border-r border-border">
              <p className="text-xs text-muted-foreground mb-1">Regular 💎</p>
              <p className="text-xl font-bold text-foreground">{product.price.regular}</p>
            </div>
            <div className="flex-1 text-center">
              <p className="text-xs text-muted-foreground mb-1">Extended 👑</p>
              <p className="text-xl font-bold gradient-text">{product.price.extended}</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <motion.a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-transparent transition-all duration-300 rounded-xl"
              >
                👁️ Preview
                <ExternalLink className="ml-2" size={16} />
              </Button>
            </motion.a>
            <motion.div
              className="flex-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to={product.internalLink}>
                <Button
                  className={`w-full bg-gradient-to-r ${product.gradient} text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 rounded-xl`}
                >
                  🛍️ Buy Now
                  <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section id="products" className="py-24 relative overflow-hidden bg-muted/30">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-primary/5 to-transparent blur-3xl animate-morph"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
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
            📦 Our Products
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Ready-to-Use </span>
            <span className="gradient-text-animated">Digital Products</span>
            <span className="ml-2">✨</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Launch your business faster with our battle-tested, production-ready software products 🚀
            Customizable, scalable, and backed by world-class support.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>

        {/* View All Products */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">
            Can't find what you need? We build custom solutions too 🛠️
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/#contact">
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-xl"
              >
                💡 Request Custom Solution
                <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
