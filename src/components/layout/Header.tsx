import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: "Residential Construction", path: "/services/residential" },
    { name: "Commercial Construction", path: "/services/commercial" },
    { name: "Renovation & Remodeling", path: "/services/renovation" },
    { name: "Design & Planning", path: "/services/design" },
    { name: "Project Management", path: "/services/management" },
    { name: "Interior Design", path: "/services/interior" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/98 shadow-lg backdrop-blur-md border border-border/30 rounded-lg" 
          : "bg-background/90 backdrop-blur-md border border-border/10 rounded-lg"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center shadow-sm">
              <span className="text-xl font-bold text-primary-foreground">BR</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-primary tracking-tight">BuildRight</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Construction & Design</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>Home</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/") ? "w-full" : ""
              }`}></span>
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/about") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>About Us</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/about") ? "w-full" : ""
              }`}></span>
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`text-sm font-medium transition-colors flex items-center gap-1 relative group ${
                  location.pathname.startsWith("/services")
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                  location.pathname.startsWith("/services") ? "w-full" : ""
                }`}></span>
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-card/95 backdrop-blur-md rounded-md shadow-xl border border-border/40 z-50 animate-fade-in overflow-hidden">
                  {services.map((service, index) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2.5 text-sm hover:bg-primary/10 transition-colors border-b border-border/10 last:border-0"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/projects"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/projects") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>Projects</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/projects") ? "w-full" : ""
              }`}></span>
            </Link>
            <Link
              to="/blog"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/blog") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>Blog</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/blog") ? "w-full" : ""
              }`}></span>
            </Link>
            <Link
              to="/faq"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/faq") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>FAQ</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/faq") ? "w-full" : ""
              }`}></span>
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors relative group ${
                isActive("/contact") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              <span>Contact</span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                isActive("/contact") ? "w-full" : ""
              }`}></span>
            </Link>
          </div>

          <div className="hidden lg:block">
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="default" className="shadow-md">
                Get Free Quote
              </ButtonEnhanced>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary p-1 rounded-md hover:bg-primary/5 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/20 animate-fade-in">
            <div className="flex flex-col">
              <Link
                to="/"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <div className="py-1">
                <button
                  className="w-full text-left py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md flex items-center justify-between"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  Services
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {isServicesOpen && (
                  <div className="mt-1 flex flex-col bg-muted/50 rounded-md overflow-hidden">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="py-2 px-4 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors border-b border-border/10 last:border-0"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link
                to="/projects"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/blog"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/faq"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                className="py-2.5 px-2 font-medium text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="mt-4 px-2">
                <Link to="/quote" onClick={() => setIsMobileMenuOpen(false)}>
                  <ButtonEnhanced variant="accent" size="default" className="w-full shadow-md">
                    Get Free Quote
                  </ButtonEnhanced>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
