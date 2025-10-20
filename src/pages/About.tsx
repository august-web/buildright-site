import { Shield, Target, Users, Lightbulb, Award, Clock, CheckCircle2 } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
  const values = [
    { icon: Shield, title: "Integrity", desc: "We maintain the highest standards of honesty and transparency in all our dealings" },
    { icon: Target, title: "Excellence", desc: "We strive for perfection in every project, big or small" },
    { icon: Users, title: "Collaboration", desc: "We work closely with clients to bring their vision to life" },
    { icon: Lightbulb, title: "Innovation", desc: "We embrace new technologies and methods to improve quality and efficiency" },
    { icon: Award, title: "Quality", desc: "Premium materials and expert craftsmanship in every detail" },
    { icon: Clock, title: "Reliability", desc: "On-time delivery and consistent communication throughout the project" },
  ];

  const team = [
    { name: "Michael Chen", role: "CEO & Founder", bio: "With 35 years in construction, Michael leads BuildRight with a vision for excellence and innovation." },
    { name: "Sarah Johnson", role: "Chief Operating Officer", bio: "Sarah oversees operations, ensuring every project meets our high standards for quality and efficiency." },
    { name: "David Martinez", role: "Lead Architect", bio: "Award-winning architect with expertise in sustainable and modern design principles." },
    { name: "Emily Williams", role: "Project Manager", bio: "Emily coordinates teams and timelines to deliver projects on schedule and within budget." },
    { name: "James Thompson", role: "Senior Engineer", bio: "Structural engineering expert with 20+ years of experience in complex projects." },
    { name: "Lisa Rodriguez", role: "Interior Designer", bio: "Creative designer specializing in residential and commercial interior spaces." },
  ];

  const certifications = [
    "Licensed General Contractor (Class A)",
    "OSHA Safety Certified",
    "LEED Accredited Professional",
    "Green Building Certification",
    "BBB A+ Rating",
    "EPA Lead-Safe Certified",
  ];

  const awards = [
    { year: "2024", title: "Best Commercial Construction Project", org: "NY Construction Association" },
    { year: "2023", title: "Excellence in Green Building", org: "Sustainable Building Council" },
    { year: "2022", title: "Residential Project of the Year", org: "American Builders Association" },
    { year: "2021", title: "Safety Excellence Award", org: "National Safety Council" },
  ];

  const timeline = [
    { year: "1995", event: "BuildRight founded in New York City" },
    { year: "2000", event: "Expanded to commercial construction services" },
    { year: "2005", event: "Reached milestone of 100 completed projects" },
    { year: "2010", event: "Opened second office in Brooklyn" },
    { year: "2015", event: "Achieved LEED certification for sustainable building" },
    { year: "2020", event: "Celebrated 25 years and 750+ completed projects" },
    { year: "2025", event: "Leading the region with 150+ team members" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-95"></div>
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-10"></div>
        <div className="absolute top-1/2 right-0 w-1/3 h-1/2 bg-accent/20 blur-[150px] -translate-y-1/2"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <div className="inline-block px-4 py-1 bg-accent/90 text-accent-foreground text-sm font-semibold rounded-full mb-6 backdrop-blur-sm animate-fade-in">
              ESTABLISHED 1995
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              About <span className="text-accent">BuildRight</span>
            </h1>
            <p className="text-lg lg:text-xl opacity-95 animate-fade-in leading-relaxed">
              Building excellence since 1995. We are a family-owned construction company dedicated to transforming visions into reality with integrity, innovation, and unmatched craftsmanship.
            </p>
            
            <div className="flex justify-center mt-10 space-x-4 animate-fade-in">
              <div className="flex flex-col items-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg border border-primary-foreground/20">
                <span className="text-3xl font-bold">850+</span>
                <span className="text-sm">Projects</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg border border-primary-foreground/20">
                <span className="text-3xl font-bold">29</span>
                <span className="text-sm">Years</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg border border-primary-foreground/20">
                <span className="text-3xl font-bold">150+</span>
                <span className="text-sm">Team Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6">
                BuildRight Construction & Design was founded in 1995 by Michael Chen with a simple mission: to build exceptional structures while maintaining unwavering integrity and delivering outstanding client service.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                What started as a small residential construction company has grown into one of New York's most trusted names in construction and design. We have completed over 850 projects, ranging from custom homes to large commercial complexes.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, we employ 150+ skilled professionals and continue to push the boundaries of what's possible in construction while staying true to our core values of quality, integrity, and customer satisfaction.
              </p>
            </div>
            <div className="relative">
              <img
                src={aboutTeam}
                alt="BuildRight Team"
                className="rounded-xl shadow-strong"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-1/4 h-1/3 bg-accent/10 blur-[100px]"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4 animate-fade-in">
              OUR PURPOSE
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 animate-fade-in-up">Our Mission & Values</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card p-8 lg:p-12 rounded-xl shadow-soft animate-fade-in-up [animation-delay:200ms]">
              <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-lg text-foreground">
                To deliver exceptional construction and design services that exceed client expectations while maintaining the highest standards of safety, quality, and professionalism. We build lasting relationships through honest communication and superior craftsmanship.
              </p>
            </div>
            <div className="bg-card p-8 lg:p-12 rounded-xl shadow-soft animate-fade-in-up [animation-delay:400ms]">
              <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-lg text-foreground">
                To be the most trusted and innovative construction company in the region, known for transforming spaces and enriching communities through sustainable building practices and cutting-edge design solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="p-8 rounded-xl bg-card border border-border hover:border-accent hover:shadow-medium transition-all">
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-1/3 bg-primary/10 blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-5"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4 animate-fade-in">
              OUR EXPERTS
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4 animate-fade-in-up">Meet Our Team</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="bg-card rounded-xl overflow-hidden shadow-medium border border-primary/5 hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-64 bg-gradient-accent"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-accent font-semibold mb-3">{member.role}</p>
                  <p className="text-muted-foreground line-clamp-3">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Certifications & Licenses</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fully licensed, certified, and insured for your peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Awards & Recognition</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry recognition for excellence and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {awards.map((award, index) => (
              <div key={index} className="p-6 bg-card rounded-xl shadow-soft border-l-4 border-accent">
                <div className="flex items-start gap-4">
                  <Award className="w-12 h-12 text-accent flex-shrink-0" />
                  <div>
                    <div className="text-sm text-accent font-semibold mb-1">{award.year}</div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{award.title}</h3>
                    <p className="text-muted-foreground">{award.org}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three decades of growth and excellence
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="relative pl-8 pb-8 border-l-2 border-accent last:border-0">
                <div className="absolute left-0 top-0 w-4 h-4 bg-accent rounded-full -translate-x-[9px]"></div>
                <div className="text-accent font-bold text-lg mb-1">{item.year}</div>
                <div className="text-foreground text-lg">{item.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
