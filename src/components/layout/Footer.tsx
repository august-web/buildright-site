import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing to our newsletter!");
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-10"></div>
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-accent/20 blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-background/10 blur-[100px]"></div>
      
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 w-full h-8 bg-background" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}></div>
      
      <div className="container relative z-10 mx-auto px-4 lg:px-8 py-16 lg:py-20">
        {/* Newsletter Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.7 }}
          className="relative mb-16 p-6 lg:p-8 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 shadow-strong"
        >
          <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/10 blur-[80px]"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <div className="inline-block px-3 py-1 bg-accent/90 text-accent-foreground text-xs font-semibold rounded-full mb-3">
                STAY UPDATED
              </div>
              <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-sm text-primary-foreground/80 max-w-md">
                Get the latest news, project updates, and industry insights delivered directly to your inbox.
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 focus:border-accent/70 focus:outline-none focus:ring-2 focus:ring-accent/30 text-sm backdrop-blur-sm placeholder:text-primary-foreground/50"
                  required
                />
              </div>
              <ButtonEnhanced type="submit" variant="accent" size="default" className="shadow-glow-accent">
                Subscribe <ArrowRight className="w-4 h-4 ml-1" />
              </ButtonEnhanced>
            </form>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/70 rounded-lg flex items-center justify-center shadow-glow-accent">
                <span className="text-2xl font-bold text-accent-foreground">BR</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">BuildRight</span>
                <span className="text-xs opacity-90">Construction & Design</span>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Building excellence since 1995. Your trusted partner for residential, commercial, and industrial construction projects.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-accent transition-all duration-300 hover:scale-110 border border-primary-foreground/10"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-accent transition-all duration-300 hover:scale-110 border border-primary-foreground/10"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-accent transition-all duration-300 hover:scale-110 border border-primary-foreground/10"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-accent transition-all duration-300 hover:scale-110 border border-primary-foreground/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bold text-lg mb-5 flex items-center">
              <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/projects", label: "Our Projects" },
                { to: "/blog", label: "Blog" },
                { to: "/faq", label: "FAQ" },
                { to: "/contact", label: "Contact Us" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to} 
                    className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-accent mr-0 group-hover:w-2 group-hover:mr-2 transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-bold text-lg mb-5 flex items-center">
              <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
              Services
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/services/residential", label: "Residential Construction" },
                { to: "/services/commercial", label: "Commercial Construction" },
                { to: "/services/renovation", label: "Renovation & Remodeling" },
                { to: "/services/design", label: "Design & Planning" },
                { to: "/services/management", label: "Project Management" },
                { to: "/services/interior", label: "Interior Design" }
              ].map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.to} 
                    className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-accent mr-0 group-hover:w-2 group-hover:mr-2 transition-all duration-300"></span>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="font-bold text-lg mb-5 flex items-center">
              <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/10 group-hover:bg-accent/20 transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm opacity-90">
                    2450 Broadway, Suite 450<br />
                    New York, NY 10024
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/10 group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+12125551234" className="text-sm opacity-90 hover:text-accent transition-colors">
                  (212) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/10 group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:info@buildright.com" className="text-sm opacity-90 hover:text-accent transition-colors">
                  info@buildright.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm opacity-90"
        >
          <p>&copy; {new Date().getFullYear()} BuildRight Construction & Design. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
