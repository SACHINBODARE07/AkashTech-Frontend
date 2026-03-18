import { motion } from 'framer-motion';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Github,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const footerLinks = {
  company: [
    { name: 'About Us', href: '#about', isRoute: false },
    { name: 'Careers', href: '/careers', isRoute: true },
    { name: 'Blog', href: '/blog', isRoute: true },
    { name: 'Contact', href: '#contact', isRoute: false },
  ],
  services: [
    { name: 'Web Development', href: '#services', isRoute: false },
    { name: 'Mobile Apps', href: '#services', isRoute: false },
    { name: 'eCommerce', href: '#services', isRoute: false },
    { name: 'Custom Software', href: '#services', isRoute: false },
  ],
  support: [
    { name: 'Help Center', href: '#', isRoute: false },
    { name: 'Documentation', href: '#', isRoute: false },
    { name: 'Privacy Policy', href: '#', isRoute: false },
    { name: 'Terms of Service', href: '#', isRoute: false },
  ],
};

export default function Footer() {
  const { settings } = useSiteSettings();

  const socialLinks = [
    { icon: Facebook, href: settings.social_links.facebook || '#', label: 'Facebook', emoji: '📘' },
    { icon: Twitter, href: settings.social_links.twitter || '#', label: 'Twitter', emoji: '🐦' },
    { icon: Linkedin, href: settings.social_links.linkedin || '#', label: 'LinkedIn', emoji: '💼' },
    { icon: Instagram, href: settings.social_links.instagram || '#', label: 'Instagram', emoji: '📸' },
    { icon: Github, href: settings.social_links.github || '#', label: 'GitHub', emoji: '🐙' },
  ];

  const contactInfo = [
    { icon: Mail, label: settings.contact_email, emoji: '📧' },
    { icon: Phone, label: settings.contact_phone, emoji: '📞' },
    { icon: MapPin, label: settings.address, emoji: '📍' },
  ];

  const companyName = settings.company_name || 'AkashTech';
  const nameParts = companyName.length > 5 
    ? [companyName.slice(0, Math.ceil(companyName.length / 2)), companyName.slice(Math.ceil(companyName.length / 2))]
    : [companyName, ''];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative border-t border-border bg-muted/30">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      {/* Gradient top edge */}
      <div className="section-divider" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <motion.a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#home');
                }}
                className="flex items-center gap-3 mb-6"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {settings ? (
                  // <img src={settings.logo} alt={companyName} className="w-10 h-10 rounded-xl object-contain" />
                   <img 
  src={ "/AkashTech-logo.png"} 
  alt={companyName} 
  className="w-30 h-20 rounded-xl object-contain" 
/>
                ) : (
                  <motion.div 
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
                    whileHover={{ rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <span className="text-primary-foreground font-display font-bold text-xl">
                      {companyName.charAt(0)}
                    </span>
                  </motion.div>
                )}
                {/* <span className="font-display text-xl font-bold text-foreground">
                  {nameParts[0]}<span className="gradient-text">{nameParts[1]}</span>
                </span> */}
              </motion.a>
              <p className="text-muted-foreground max-w-sm mb-6">
                {settings.tagline || 'Transforming businesses through innovative software solutions. Building the future, one line of code at a time.'} 🚀
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="text-sm">{item.emoji}</span>
                    <span className="text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href !== '#' ? '_blank' : undefined}
                    rel={social.href !== '#' ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary-foreground hover:bg-gradient-to-br hover:from-primary hover:via-secondary hover:to-accent transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-1">🏢 Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {link.isRoute ? (
                      <motion.div whileHover={{ x: 3 }}>
                        <Link
                          to={link.href}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                        >
                          {link.name}
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }}
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                        whileHover={{ x: 3 }}
                      >
                        {link.name}
                      </motion.a>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-1">⚙️ Services</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <motion.a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                      whileHover={{ x: 3 }}
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-1">🛟 Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <motion.a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                      whileHover={{ x: 3 }}
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-1">📬 Stay Updated</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Subscribe to our newsletter for the latest updates ✨
              </p>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  placeholder="Enter email"
                  className="flex-1 px-4 py-2 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left flex items-center gap-1">
            © {new Date().getFullYear()} {companyName}. Made with <Heart size={14} className="text-primary fill-primary" /> All rights reserved.
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/50 text-sm text-muted-foreground hover:text-primary hover:bg-muted transition-all duration-300 group"
          >
            ⬆️ Back to top
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowUp size={16} />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
