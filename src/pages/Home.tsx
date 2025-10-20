import { Link } from "react-router-dom";
import { Building2, Users, Award, TrendingUp, Home as HomeIcon, Building, Wrench, PenTool, ClipboardCheck, Palette, ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-construction.jpg";
import projectResidential from "@/assets/project-residential-1.jpg";
import projectCommercial from "@/assets/project-commercial-1.jpg";
import projectRenovation from "@/assets/project-renovation-1.jpg";
import projectIndustrial from "@/assets/project-industrial-1.jpg";

const Home = () => {
  const [counts, setCounts] = useState({ projects: 0, years: 0, clients: 0, team: 0 });

  useEffect(() => {
    const animateValue = (key: keyof typeof counts, end: number, duration: number) => {
      let start = 0;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCounts(prev => ({ ...prev, [key]: end }));
          clearInterval(timer);
        } else {
          setCounts(prev => ({ ...prev, [key]: Math.floor(start) }));
        }
      }, 16);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateValue('projects', 850, 2000);
          animateValue('years', 29, 2000);
          animateValue('clients', 1200, 2000);
          animateValue('team', 150, 2000);
          observer.disconnect();
        }
      });
    });

    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: HomeIcon, title: "Residential Construction", desc: "Custom homes built to your exact specifications with premium materials and craftsmanship.", link: "/services/residential" },
    { icon: Building, title: "Commercial Construction", desc: "Modern office buildings, retail spaces, and commercial complexes delivered on time and budget.", link: "/services/commercial" },
    { icon: Wrench, title: "Renovation & Remodeling", desc: "Transform your existing space with our expert renovation and remodeling services.", link: "/services/renovation" },
    { icon: PenTool, title: "Design & Planning", desc: "Comprehensive architectural design and planning services for projects of all sizes.", link: "/services/design" },
    { icon: ClipboardCheck, title: "Project Management", desc: "Professional project management ensuring seamless execution from start to finish.", link: "/services/management" },
    { icon: Palette, title: "Interior Design", desc: "Beautiful, functional interior spaces that reflect your style and needs.", link: "/services/interior" },
  ];

  const featuredProjects = [
    { image: projectResidential, title: "Modern Luxury Residence", category: "Residential", location: "Manhattan, NY", link: "/projects/1" },
    { image: projectCommercial, title: "Downtown Office Complex", category: "Commercial", location: "Brooklyn, NY", link: "/projects/2" },
    { image: projectRenovation, title: "Historic Home Renovation", category: "Renovation", location: "Queens, NY", link: "/projects/3" },
    { image: projectIndustrial, title: "Industrial Warehouse", category: "Industrial", location: "Jersey City, NJ", link: "/projects/4" },
  ];

  const testimonials = [
    { name: "Sarah Mitchell", role: "Homeowner", text: "BuildRight exceeded our expectations in every way. The attention to detail and professionalism was outstanding. Our dream home became a reality!", rating: 5 },
    { name: "James Rodriguez", role: "Business Owner", text: "They completed our commercial project ahead of schedule and under budget. The quality is exceptional and our clients love the new space.", rating: 5 },
    { name: "Emily Chen", role: "Property Developer", text: "We have worked with BuildRight on multiple projects. Their consistency, reliability, and craftsmanship make them our go-to construction partner.", rating: 5 },
  ];

  const blogPosts = [
    { title: "10 Modern Construction Trends Shaping 2025", date: "March 15, 2025", category: "Trends", excerpt: "Discover the latest innovations transforming the construction industry this year.", link: "/blog/1" },
    { title: "Sustainable Building Materials Guide", date: "March 10, 2025", category: "Sustainability", excerpt: "Learn about eco-friendly materials that reduce environmental impact without compromising quality.", link: "/blog/2" },
    { title: "How to Plan a Successful Renovation Project", date: "March 5, 2025", category: "Tips", excerpt: "Essential steps and considerations for planning your home renovation from start to finish.", link: "/blog/3" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-10"></div>
        <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-accent/20 blur-[150px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/30 blur-[100px]"></div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 text-left text-primary-foreground md:pr-8">
            <div className="inline-block px-4 py-1 bg-accent/90 text-accent-foreground text-sm font-semibold rounded-full mb-6 backdrop-blur-sm animate-fade-in">
              PREMIER CONSTRUCTION SERVICES
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in-up leading-tight">
              Building <span className="text-accent">Dreams</span> Into <span className="text-accent">Reality</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl opacity-95 animate-fade-in leading-relaxed">
              Professional construction and design services for residential, commercial, and industrial projects. Excellence delivered since 1995.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in">
              <Link to="/quote">
                <ButtonEnhanced variant="hero" size="xl" className="shadow-glow-accent">
                  Get Free Quote
                </ButtonEnhanced>
              </Link>
              <Link to="/projects">
                <ButtonEnhanced variant="outline" size="xl" className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  View Projects
                </ButtonEnhanced>
              </Link>
            </div>
            
            <div className="flex items-center mt-12 space-x-6 animate-fade-in">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-primary-foreground bg-accent/80 flex items-center justify-center text-xs font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="font-semibold">Trusted by 1,200+ clients</div>
                <div className="flex items-center mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="ml-1 text-primary-foreground/90">5.0 (850+ reviews)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden md:block md:w-2/5 animate-float">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/30 rounded-full blur-xl"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/40 rounded-full blur-xl"></div>
              <div className="bg-card/90 backdrop-blur-sm p-6 rounded-xl border border-border shadow-strong">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-accent mr-2" /> Why Choose BuildRight
                </h3>
                <ul className="space-y-3">
                  {["29+ Years Experience", "Award-Winning Designs", "On-Time Completion", "Premium Materials"].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-2 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive construction solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group p-8 rounded-xl bg-card border border-border hover:border-accent hover:shadow-strong transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all">
                  <service.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.desc}</p>
                <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing our commitment to excellence and quality craftsmanship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project, index) => (
              <Link
                key={index}
                to={project.link}
                className="group relative overflow-hidden rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mb-1 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-sm opacity-90">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/projects">
              <ButtonEnhanced variant="accent" size="lg">
                View All Projects
              </ButtonEnhanced>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Building2 className="w-12 h-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl lg:text-5xl font-bold mb-2">{counts.projects}+</div>
              <div className="text-sm lg:text-base opacity-90">Projects Completed</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl lg:text-5xl font-bold mb-2">{counts.years}+</div>
              <div className="text-sm lg:text-base opacity-90">Years Experience</div>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl lg:text-5xl font-bold mb-2">{counts.clients}+</div>
              <div className="text-sm lg:text-base opacity-90">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl lg:text-5xl font-bold mb-2">{counts.team}+</div>
              <div className="text-sm lg:text-base opacity-90">Team Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Why Choose BuildRight</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We are committed to delivering exceptional results that exceed expectations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Licensed & Insured", desc: "Fully licensed, bonded, and insured for your peace of mind" },
              { title: "Expert Team", desc: "Skilled professionals with decades of combined experience" },
              { title: "Quality Materials", desc: "Premium materials from trusted suppliers" },
              { title: "On-Time Delivery", desc: "Proven track record of meeting deadlines" },
              { title: "Transparent Pricing", desc: "No hidden costs, clear and detailed quotes" },
              { title: "Customer Satisfaction", desc: "98% client satisfaction rate with guaranteed workmanship" },
            ].map((item, index) => (
              <div key={index} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real feedback from real people who trusted us with their projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-xl p-8 shadow-soft">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">{testimonial.text}</p>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Latest from Our Blog</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert insights, tips, and industry news
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Link
                key={index}
                to={post.link}
                className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-accent"></div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/blog">
              <ButtonEnhanced variant="accent" size="lg">
                View All Articles
              </ButtonEnhanced>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-95">
            Get a free consultation and quote today. Let's turn your vision into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quote">
              <ButtonEnhanced variant="accent" size="xl">
                Get Free Quote
              </ButtonEnhanced>
            </Link>
            <Link to="/contact">
              <ButtonEnhanced variant="outline" size="xl" className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Contact Us
              </ButtonEnhanced>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
