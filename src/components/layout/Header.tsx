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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background shadow-medium" : "bg-background/95 backdrop-blur-sm"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-accent-foreground">BR</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-primary">BuildRight</span>
              <span className="text-xs text-muted-foreground">Construction & Design</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                isActive("/") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors ${
                isActive("/about") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              About Us
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`font-medium transition-colors flex items-center gap-1 ${
                  location.pathname.startsWith("/services")
                    ? "text-accent"
                    : "text-foreground hover:text-accent"
                }`}
              >
                Services
                <ChevronDown className="w-4 h-4" />
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-card rounded-lg shadow-strong border border-border z-50">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-3 text-sm hover:bg-accent hover:text-accent-foreground transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/projects"
              className={`font-medium transition-colors ${
                isActive("/projects") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              Projects
            </Link>
            <Link
              to="/blog"
              className={`font-medium transition-colors ${
                isActive("/blog") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              Blog
            </Link>
            <Link
              to="/faq"
              className={`font-medium transition-colors ${
                isActive("/faq") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className={`font-medium transition-colors ${
                isActive("/contact") ? "text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="hidden lg:block">
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="lg">
                Get Free Quote
              </ButtonEnhanced>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <div>
                <button
                  className="font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1 mb-2"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {isServicesOpen && (
                  <div className="ml-4 flex flex-col gap-2">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="text-sm text-muted-foreground hover:text-accent transition-colors"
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
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/blog"
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/faq"
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                className="font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link to="/quote" onClick={() => setIsMobileMenuOpen(false)}>
                <ButtonEnhanced variant="accent" className="w-full">
                  Get Free Quote
                </ButtonEnhanced>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
