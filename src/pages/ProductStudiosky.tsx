import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  ArrowLeft, 
  ExternalLink, 
  Palette, 
  Image, 
  Layers, 
  Wand2, 
  Download, 
  Share2,
  CheckCircle,
  Sparkles,
  PenTool,
  Layout,
  Brush
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Scene3D from '@/components/Scene3D';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Palette,
    title: 'Design Templates',
    description: 'Thousands of professionally designed templates for every use case.',
  },
  {
    icon: PenTool,
    title: 'Advanced Editor',
    description: 'Powerful editing tools with layers, effects, and precision controls.',
  },
  {
    icon: Image,
    title: 'Stock Library',
    description: 'Access millions of high-quality stock photos, videos, and graphics.',
  },
  {
    icon: Wand2,
    title: 'AI-Powered Tools',
    description: 'Smart background removal, auto-enhance, and AI-generated suggestions.',
  },
  {
    icon: Layers,
    title: 'Brand Kit',
    description: 'Store and apply your brand colors, fonts, and logos consistently.',
  },
  {
    icon: Share2,
    title: 'Easy Sharing',
    description: 'Share designs instantly or download in multiple formats.',
  },
];

const stats = [
  { value: '5K+', label: 'Templates' },
  { value: '1M+', label: 'Stock Assets' },
  { value: '25+', label: 'Export Formats' },
  { value: '99%', label: 'Satisfaction' },
];

const designTypes = [
  { icon: Layout, label: 'Social Media' },
  { icon: Brush, label: 'Marketing' },
  { icon: Image, label: 'Presentations' },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 rounded-2xl hover:border-secondary/30 transition-all duration-300 group"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <feature.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function ProductStudiosky() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  return (
    <ThemeProvider>
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <Scene3D />
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-[100px]" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              {/* Back Link */}
              <Link to="/#products">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 cursor-pointer"
                >
                  <ArrowLeft size={20} />
                  <span>Back to Products</span>
                </motion.div>
              </Link>

              {/* Product Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-purple-400">Creative Platform</span>
              </motion.div>

              {/* Logo & Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
                  <span className="text-4xl font-bold text-white">S</span>
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold">
                  <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                    Studisky
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl sm:text-2xl text-muted-foreground mb-4"
              >
                Creative Design Studio
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
              >
                An innovative design platform that empowers creators with powerful tools for stunning 
                visual content. Create professional graphics, presentations, and marketing materials 
                in minutes—no design experience required.
              </motion.p>

              {/* Design Type Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center gap-4 mb-8"
              >
                {designTypes.map((type, index) => (
                  <div
                    key={type.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm"
                  >
                    <type.icon className="w-4 h-4 text-purple-400" />
                    <span className="text-muted-foreground">{type.label}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a href="https://studisky.com" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                  >
                    Visit Studisky
                    <ExternalLink className="ml-2" size={20} />
                  </Button>
                </a>
                <Link to="/#contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-purple-500/50 text-foreground hover:bg-purple-500/10 px-8 py-6 text-lg"
                  >
                    Start Free Trial
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl text-center"
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-500/10 text-purple-400 mb-4">
                Features
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                <span className="text-foreground">Powerful Tools for </span>
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  Creative Excellence
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to create stunning visuals, from templates to 
                AI-powered editing tools.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-24 relative">
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px]" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1 relative"
              >
                <div className="glass-card rounded-3xl p-8 border border-purple-500/20">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Social Posts', color: 'from-purple-500 to-pink-500' },
                      { label: 'Stories', color: 'from-pink-500 to-rose-500' },
                      { label: 'Presentations', color: 'from-violet-500 to-purple-500' },
                      { label: 'Thumbnails', color: 'from-rose-500 to-orange-500' },
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`aspect-square rounded-xl bg-gradient-to-br ${item.color} p-4 flex items-end`}
                      >
                        <span className="text-white text-sm font-medium">{item.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-500/30 blur-2xl" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2"
              >
                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-500/10 text-purple-400 mb-4">
                  Use Cases
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6 text-foreground">
                  Design Anything, Anywhere
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  From social media graphics to professional presentations, Studisky helps 
                  you create stunning visuals for any purpose.
                </p>
                
                <div className="space-y-4">
                  {[
                    'Social media posts, stories, and ads',
                    'Business presentations and pitch decks',
                    'Marketing materials and flyers',
                    'YouTube thumbnails and banners',
                    'Print materials and merchandise',
                  ].map((useCase, index) => (
                    <motion.div
                      key={useCase}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                      <span className="text-foreground">{useCase}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-purple-500/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-purple-500/5" />
              <div className="relative z-10">
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-foreground">
                  Start Creating Today
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of creators and businesses using Studisky to bring their ideas to life.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://studisky.com" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                    >
                      Try Studisky Free
                      <ExternalLink className="ml-2" size={20} />
                    </Button>
                  </a>
                  <Link to="/#contact">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-purple-500/50 text-foreground hover:bg-purple-500/10 px-8 py-6 text-lg"
                    >
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </ThemeProvider>
  );
}
