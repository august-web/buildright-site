import { Link, useParams } from "react-router-dom";
import { Calendar, MapPin, Ruler, Star, ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import projectResidential from "@/assets/project-residential-1.jpg";
import projectCommercial from "@/assets/project-commercial-1.jpg";
import projectRenovation from "@/assets/project-renovation-1.jpg";

const ProjectDetail = () => {
  const { id } = useParams();

  const projectsData: Record<string, any> = {
    "1": {
      title: "Modern Luxury Residence",
      category: "Residential",
      image: projectResidential,
      location: "Manhattan, NY",
      size: "4,500 sq ft",
      year: "2024",
      duration: "14 months",
      client: "Private Homeowner",
      budget: "$2.5M - $3M",
      description: "This stunning modern residence represents the pinnacle of contemporary luxury living. Built from the ground up, this custom home features an open floor plan with floor-to-ceiling windows that flood the space with natural light. The design emphasizes clean lines, premium materials, and seamless indoor-outdoor living.",
      challenges: "The primary challenge was integrating sustainable features while maintaining the sleek modern aesthetic. We worked closely with the clients to select eco-friendly materials that didn't compromise on luxury. The hillside location also required specialized foundation work and drainage solutions.",
      solution: "Our team implemented innovative green building techniques including geothermal heating, solar panels integrated into the roof design, and a rainwater collection system. The foundation was engineered with precision to ensure stability on the slope while maximizing views.",
      features: [
        "Custom architectural design",
        "Geothermal heating and cooling",
        "Floor-to-ceiling windows",
        "Gourmet chef's kitchen",
        "Home automation system",
        "Infinity edge pool",
        "Sustainable materials throughout",
        "Energy-efficient systems"
      ],
      testimonial: {
        text: "BuildRight transformed our vision into reality beyond our wildest dreams. The attention to detail, quality of work, and professionalism throughout the entire process was exceptional. We couldn't be happier with our new home.",
        author: "Michael & Jennifer Thompson",
        role: "Homeowners"
      }
    },
    "2": {
      title: "Downtown Office Complex",
      category: "Commercial",
      image: projectCommercial,
      location: "Brooklyn, NY",
      size: "85,000 sq ft",
      year: "2023",
      duration: "18 months",
      client: "TechCorp Industries",
      budget: "$15M - $18M",
      description: "A state-of-the-art office building designed for the modern workforce. This LEED Gold certified building features smart building technology, collaborative workspaces, and amenities that promote employee wellbeing and productivity.",
      challenges: "Coordinating with multiple stakeholders while maintaining an aggressive timeline. The project required careful phasing to allow adjacent businesses to continue operations without disruption.",
      solution: "We implemented a detailed construction management plan with clear communication channels and regular progress meetings. Advanced scheduling techniques and prefabrication of key components helped us meet deadlines without compromising quality.",
      features: [
        "LEED Gold Certification",
        "Smart building technology",
        "Collaborative work areas",
        "Rooftop terrace",
        "On-site fitness center",
        "Underground parking",
        "High-efficiency HVAC",
        "EV charging stations"
      ],
      testimonial: {
        text: "The BuildRight team delivered an exceptional facility that has transformed how our employees work. The building not only looks amazing but functions perfectly for our needs. They were true partners throughout the entire process.",
        author: "David Chen",
        role: "CEO, TechCorp Industries"
      }
    }
  };

  const project = projectsData[id || "1"];

  const relatedProjects = [
    { id: "2", image: projectCommercial, title: "Downtown Office Complex", category: "Commercial" },
    { id: "3", image: projectRenovation, title: "Historic Home Renovation", category: "Renovation" },
    { id: "1", image: projectResidential, title: "Modern Luxury Residence", category: "Residential" },
  ].filter(p => p.id !== id).slice(0, 3);

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="rounded-xl overflow-hidden shadow-strong">
            <img src={project.image} alt={project.title} className="w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-4">
                  {project.category}
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-4">{project.title}</h1>
                <p className="text-lg text-muted-foreground">{project.description}</p>
              </div>

              <div className="mb-8 p-6 bg-muted rounded-xl">
                <h2 className="text-2xl font-bold text-primary mb-4">Project Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-4">Challenges</h2>
                <p className="text-muted-foreground leading-relaxed">{project.challenges}</p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary mb-4">Our Solution</h2>
                <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
              </div>

              {/* Client Testimonial */}
              <div className="bg-primary text-primary-foreground p-8 rounded-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-lg mb-4 italic opacity-95">{project.testimonial.text}</p>
                <div>
                  <div className="font-bold">{project.testimonial.author}</div>
                  <div className="text-sm opacity-90">{project.testimonial.role}</div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl shadow-soft p-6 sticky top-24">
                <h3 className="text-xl font-bold text-primary mb-6">Project Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Location</div>
                      <div className="font-semibold text-foreground">{project.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Ruler className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Project Size</div>
                      <div className="font-semibold text-foreground">{project.size}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Completion Year</div>
                      <div className="font-semibold text-foreground">{project.year}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Duration</div>
                      <div className="font-semibold text-foreground">{project.duration}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground mb-1">Client</div>
                    <div className="font-semibold text-foreground">{project.client}</div>
                  </div>

                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Budget Range</div>
                    <div className="font-semibold text-foreground">{project.budget}</div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <Link to="/quote">
                    <ButtonEnhanced variant="accent" className="w-full">
                      Start Your Project
                    </ButtonEnhanced>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8">Related Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((relatedProject) => (
              <Link
                key={relatedProject.id}
                to={`/projects/${relatedProject.id}`}
                className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={relatedProject.image}
                    alt={relatedProject.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-2">
                    {relatedProject.category}
                  </span>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    {relatedProject.title}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all mt-3">
                    View Project <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
