import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { useState } from "react";
import { toast } from "sonner";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing to our newsletter!");
      setEmail("");
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-accent-foreground">BR</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">BuildRight</span>
                <span className="text-xs opacity-90">Construction & Design</span>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-4">
              Building excellence since 1995. Your trusted partner for residential, commercial, and industrial construction projects.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services/residential" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Residential Construction
                </Link>
              </li>
              <li>
                <Link to="/services/commercial" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Commercial Construction
                </Link>
              </li>
              <li>
                <Link to="/services/renovation" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Renovation & Remodeling
                </Link>
              </li>
              <li>
                <Link to="/services/design" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Design & Planning
                </Link>
              </li>
              <li>
                <Link to="/services/management" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Project Management
                </Link>
              </li>
              <li>
                <Link to="/services/interior" className="text-sm opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Interior Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm opacity-90">
                  2450 Broadway, Suite 450<br />
                  New York, NY 10024
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+12125551234" className="text-sm opacity-90 hover:text-accent transition-colors">
                  (212) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@buildright.com" className="text-sm opacity-90 hover:text-accent transition-colors">
                  info@buildright.com
                </a>
              </div>
            </div>

            <h4 className="font-semibold mb-2">Newsletter</h4>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-md bg-primary-light text-primary-foreground border border-primary-light focus:border-accent focus:outline-none text-sm"
                required
              />
              <ButtonEnhanced type="submit" variant="accent" size="sm">
                Subscribe
              </ButtonEnhanced>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-light mt-8 pt-8 text-center text-sm opacity-90">
          <p>&copy; {new Date().getFullYear()} BuildRight Construction & Design. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
