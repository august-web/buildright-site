import { useState } from "react";
import { Link } from "react-router-dom";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import projectResidential from "@/assets/project-residential-1.jpg";
import projectCommercial from "@/assets/project-commercial-1.jpg";
import projectRenovation from "@/assets/project-renovation-1.jpg";
import projectIndustrial from "@/assets/project-industrial-1.jpg";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Residential", "Commercial", "Renovation", "Industrial"];

  const projects = [
    { 
      id: 1, 
      image: projectResidential, 
      title: "Modern Luxury Residence", 
      category: "Residential", 
      location: "Manhattan, NY",
      size: "4,500 sq ft",
      year: "2024",
      description: "Contemporary custom home featuring open floor plan, floor-to-ceiling windows, and sustainable materials."
    },
    { 
      id: 2, 
      image: projectCommercial, 
      title: "Downtown Office Complex", 
      category: "Commercial", 
      location: "Brooklyn, NY",
      size: "85,000 sq ft",
      year: "2023",
      description: "Modern office building with LEED Gold certification, featuring smart building technology and collaborative workspaces."
    },
    { 
      id: 3, 
      image: projectRenovation, 
      title: "Historic Home Renovation", 
      category: "Renovation", 
      location: "Queens, NY",
      size: "3,200 sq ft",
      year: "2024",
      description: "Complete renovation preserving historic charm while adding modern amenities and energy-efficient systems."
    },
    { 
      id: 4, 
      image: projectIndustrial, 
      title: "Distribution Center", 
      category: "Industrial", 
      location: "Jersey City, NJ",
      size: "120,000 sq ft",
      year: "2023",
      description: "State-of-the-art warehouse facility with automated systems and sustainable energy solutions."
    },
    { 
      id: 5, 
      image: projectResidential, 
      title: "Waterfront Estate", 
      category: "Residential", 
      location: "Long Island, NY",
      size: "6,800 sq ft",
      year: "2023",
      description: "Luxury waterfront property with infinity pool, private dock, and panoramic views."
    },
    { 
      id: 6, 
      image: projectCommercial, 
      title: "Retail Shopping Center", 
      category: "Commercial", 
      location: "Bronx, NY",
      size: "45,000 sq ft",
      year: "2024",
      description: "Mixed-use retail complex featuring modern storefronts and community spaces."
    },
    { 
      id: 7, 
      image: projectRenovation, 
      title: "Brownstone Restoration", 
      category: "Renovation", 
      location: "Brooklyn, NY",
      size: "2,800 sq ft",
      year: "2023",
      description: "Careful restoration of century-old brownstone maintaining architectural integrity."
    },
    { 
      id: 8, 
      image: projectCommercial, 
      title: "Medical Office Building", 
      category: "Commercial", 
      location: "Manhattan, NY",
      size: "32,000 sq ft",
      year: "2024",
      description: "Modern medical facility with specialized patient care areas and advanced infrastructure."
    },
    { 
      id: 9, 
      image: projectResidential, 
      title: "Suburban Custom Home", 
      category: "Residential", 
      location: "Westchester, NY",
      size: "5,200 sq ft",
      year: "2024",
      description: "Family home with open concept design, gourmet kitchen, and outdoor living spaces."
    },
    { 
      id: 10, 
      image: projectIndustrial, 
      title: "Manufacturing Facility", 
      category: "Industrial", 
      location: "Newark, NJ",
      size: "95,000 sq ft",
      year: "2023",
      description: "Advanced manufacturing plant with clean room capabilities and efficient workflow design."
    },
    { 
      id: 11, 
      image: projectRenovation, 
      title: "Kitchen & Bath Remodel", 
      category: "Renovation", 
      location: "Manhattan, NY",
      size: "1,200 sq ft",
      year: "2024",
      description: "Luxury kitchen and master bathroom renovation with high-end finishes and smart home integration."
    },
    { 
      id: 12, 
      image: projectCommercial, 
      title: "Hotel Renovation", 
      category: "Commercial", 
      location: "Queens, NY",
      size: "55,000 sq ft",
      year: "2023",
      description: "Complete hotel transformation including 120 guest rooms, lobby, and amenity spaces."
    },
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Projects</h1>
            <p className="text-lg lg:text-xl opacity-95">
              Explore our portfolio of completed projects showcasing quality craftsmanship and innovative design solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeFilter === category
                    ? "bg-accent text-accent-foreground shadow-medium"
                    : "bg-muted text-foreground hover:bg-muted-foreground/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.location} • {project.size}</p>
                  <p className="text-muted-foreground line-clamp-2">{project.description}</p>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your vision and create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="lg">
                Get Free Quote
              </ButtonEnhanced>
            </Link>
            <Link to="/contact">
              <ButtonEnhanced variant="outline" size="lg">
                Contact Us
              </ButtonEnhanced>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
