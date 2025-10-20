import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import projectResidential from "@/assets/project-residential-1.jpg";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Residential = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    "Custom home design and construction",
    "Home additions and extensions",
    "Multi-family residential projects",
    "Luxury home builds",
    "Energy-efficient construction",
    "Smart home integration",
    "Sustainable building practices",
    "Complete project management"
  ];

  const process = [
    { step: "1", title: "Initial Consultation", desc: "Discuss your vision, budget, and timeline" },
    { step: "2", title: "Design & Planning", desc: "Architectural design and detailed planning" },
    { step: "3", title: "Permits & Approvals", desc: "Handle all necessary permits and approvals" },
    { step: "4", title: "Construction", desc: "Build your dream home with expert craftsmanship" },
    { step: "5", title: "Final Walkthrough", desc: "Quality inspection and project completion" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70"></div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-20"></div>
        <div className="absolute top-1/2 right-0 w-1/3 h-1/2 bg-accent/30 blur-[120px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-background/20 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1 bg-background/90 text-primary text-sm font-semibold rounded-full mb-6 backdrop-blur-sm"
            >
              RESIDENTIAL SERVICES
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold mb-6 text-primary-foreground"
            >
              Residential <span className="text-background">Construction</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg lg:text-xl text-primary-foreground/95"
            >
              Building custom homes that reflect your lifestyle and exceed your expectations
            </motion.p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-background"></div>
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-5"></div>
        <div className="absolute top-0 right-0 w-1/4 h-1/3 bg-primary/10 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -30 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="inline-block px-4 py-1 bg-primary/90 text-primary-foreground text-sm font-semibold rounded-full mb-6">
                PREMIUM SERVICES
              </div>
              <h2 className="text-3xl font-bold text-primary mb-6">Premium Residential Construction Services</h2>
              <p className="text-lg text-muted-foreground mb-8">
                With nearly three decades of experience, we specialize in creating exceptional residential spaces. From custom single-family homes to luxury estates, we bring unparalleled craftsmanship and attention to detail to every project.
              </p>
              <div className="grid grid-cols-1 gap-4">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 30 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-accent/20 to-background rounded-2xl blur-lg opacity-50 -z-10"></div>
              <img 
                src={projectResidential} 
                alt="Residential Construction" 
                className="rounded-xl shadow-strong border border-border/50 w-full h-auto object-cover"
              />
            </motion.div>
          </div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-center mb-12"
          >
            <div className="inline-block px-4 py-1 bg-accent/90 text-accent-foreground text-sm font-semibold rounded-full mb-6">
              OUR APPROACH
            </div>
            <h2 className="text-3xl font-bold text-primary mb-2">Our Process</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-8"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16">
            {process.map((item, index) => (
              <motion.div 
                key={item.step} 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="text-center relative"
              >
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-full h-0.5 bg-accent/30"></div>
                )}
                <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground font-bold text-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-accent">
                  {item.step}
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="text-center mt-12 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/10 to-transparent blur-xl -z-10"></div>
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="lg" className="shadow-glow-accent">
                Start Your Project <ArrowRight className="w-5 h-5 ml-2" />
              </ButtonEnhanced>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Residential;
