import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import projectResidential from "@/assets/project-residential-1.jpg";

const Residential = () => {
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
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Residential Construction</h1>
            <p className="text-lg lg:text-xl opacity-95">
              Building custom homes that reflect your lifestyle and exceed your expectations
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Premium Residential Construction Services</h2>
              <p className="text-lg text-muted-foreground mb-6">
                With nearly three decades of experience, we specialize in creating exceptional residential spaces. From custom single-family homes to luxury estates, we bring unparalleled craftsmanship and attention to detail to every project.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <img src={projectResidential} alt="Residential Construction" className="rounded-xl shadow-strong" />
          </div>

          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="lg">
                Start Your Project <ArrowRight className="w-5 h-5 ml-2" />
              </ButtonEnhanced>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Residential;
