import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    projectType: "",
    budgetRange: "",
    timeline: "",
    message: "",
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceTypes = [
    "Residential Construction",
    "Commercial Construction",
    "Renovation & Remodeling",
    "Design & Planning",
    "Project Management",
    "Interior Design",
  ];

  const projectTypes = ["New Construction", "Renovation", "Addition", "Repair", "Consultation", "Other"];
  const budgetRanges = ["Under $50K", "$50K - $100K", "$100K - $250K", "$250K - $500K", "$500K+", "Not Sure"];
  const timelines = ["ASAP", "1-3 months", "3-6 months", "6-12 months", "12+ months", "Flexible"];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.serviceType) newErrors.serviceType = "Please select a service type";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        toast.success("Thank you for contacting us! We'll get back to you within 24 hours.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          serviceType: "",
          projectType: "",
          budgetRange: "",
          timeline: "",
          message: "",
        });
        setIsSubmitting(false);
      }, 1000);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg lg:text-xl opacity-95">
              Have a project in mind? Get in touch with our team and let's discuss how we can bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-primary mb-8">Get In Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Office Address</h3>
                    <p className="text-muted-foreground">
                      2450 Broadway, Suite 450<br />
                      New York, NY 10024
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Phone</h3>
                    <a href="tel:+12125551234" className="text-muted-foreground hover:text-accent transition-colors">
                      (212) 555-1234
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Fri: 8am-6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                    <a href="mailto:info@buildright.com" className="text-muted-foreground hover:text-accent transition-colors">
                      info@buildright.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Business Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 8:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 3:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-accent/10 rounded-xl">
                <h3 className="font-bold text-foreground mb-2">Need Immediate Assistance?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  For urgent matters or emergencies, please call our hotline:
                </p>
                <a href="tel:+12125555678" className="text-accent font-bold text-lg hover:text-accent-light transition-colors">
                  (212) 555-5678
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-card p-8 rounded-xl shadow-soft border border-border">
                <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                      placeholder="John Smith"
                    />
                    {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Phone Number <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                      placeholder="(212) 555-1234"
                    />
                    {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Service Type <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => handleChange("serviceType", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.serviceType ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                    >
                      <option value="">Select a service</option>
                      {serviceTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.serviceType && <p className="text-destructive text-sm mt-1">{errors.serviceType}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Project Type</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => handleChange("projectType", e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Budget Range</label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) => handleChange("budgetRange", e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">Timeline</label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => handleChange("timeline", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select timeline</option>
                    {timelines.map(timeline => (
                      <option key={timeline} value={timeline}>{timeline}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none`}
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
                </div>

                <ButtonEnhanced 
                  type="submit" 
                  variant="accent" 
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Sending..." : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </ButtonEnhanced>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Visit Our Office</h2>
            <p className="text-lg text-muted-foreground">
              We're located in the heart of New York City
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-medium h-[400px] bg-muted-foreground/10 flex items-center justify-center">
            <p className="text-muted-foreground">Map: 2450 Broadway, Suite 450, New York, NY 10024</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
