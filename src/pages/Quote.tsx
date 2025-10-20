import { useState, FormEvent } from "react";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { toast } from "sonner";

const Quote = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    // Step 2: Project Details
    projectType: "",
    propertyType: "",
    location: "",
    squareFootage: "",
    // Step 3: Scope of Work
    services: [] as string[],
    // Step 4: Budget & Timeline
    budget: 50000,
    timeline: "",
    startDate: "",
    // Step 5: Additional Info
    additionalNotes: "",
    hearAboutUs: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { number: 1, title: "Personal Info" },
    { number: 2, title: "Project Details" },
    { number: 3, title: "Scope of Work" },
    { number: 4, title: "Budget & Timeline" },
    { number: 5, title: "Additional Notes" },
  ];

  const projectTypes = [
    "New Construction",
    "Renovation",
    "Addition",
    "Remodel",
    "Design Only",
    "Consultation",
  ];

  const propertyTypes = [
    "Single Family Home",
    "Multi-Family Home",
    "Condo/Apartment",
    "Office Building",
    "Retail Space",
    "Industrial",
    "Other",
  ];

  const serviceOptions = [
    "General Construction",
    "Architectural Design",
    "Interior Design",
    "Structural Engineering",
    "Electrical Work",
    "Plumbing",
    "HVAC",
    "Landscaping",
    "Smart Home Integration",
    "Sustainable/Green Building",
  ];

  const timelineOptions = [
    "ASAP",
    "1-3 months",
    "3-6 months",
    "6-12 months",
    "12+ months",
    "Flexible",
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!formData.email.trim()) {
          newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = "Invalid email format";
        }
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        break;
      case 2:
        if (!formData.projectType) newErrors.projectType = "Project type is required";
        if (!formData.propertyType) newErrors.propertyType = "Property type is required";
        if (!formData.location.trim()) newErrors.location = "Location is required";
        break;
      case 3:
        if (formData.services.length === 0) newErrors.services = "Please select at least one service";
        break;
      case 4:
        if (!formData.timeline) newErrors.timeline = "Timeline is required";
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      toast.success("Quote request submitted successfully! We'll contact you within 24 hours.");
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        projectType: "",
        propertyType: "",
        location: "",
        squareFootage: "",
        services: [],
        budget: 50000,
        timeline: "",
        startDate: "",
        additionalNotes: "",
        hearAboutUs: "",
      });
      setCurrentStep(1);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const toggleService = (service: string) => {
    const services = formData.services.includes(service)
      ? formData.services.filter(s => s !== service)
      : [...formData.services, service];
    handleChange("services", services);
  };

  return (
    <div className="min-h-screen pt-20 bg-muted">
      {/* Hero */}
      <section className="py-16 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Get Your Free Quote</h1>
            <p className="text-lg lg:text-xl opacity-95">
              Tell us about your project and receive a detailed quote within 24-48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        step.number < currentStep
                          ? "bg-accent text-accent-foreground"
                          : step.number === currentStep
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.number < currentStep ? <Check className="w-5 h-5" /> : step.number}
                    </div>
                    <div className="text-xs mt-2 text-center hidden sm:block">
                      <div className={step.number === currentStep ? "text-primary font-semibold" : "text-muted-foreground"}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 transition-all ${
                        step.number < currentStep ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-strong p-8 lg:p-12">
              {/* Step 1: Personal Info */}
              {currentStep === 1 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-primary mb-6">Personal Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        First Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.firstName ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                        placeholder="John"
                      />
                      {errors.firstName && <p className="text-destructive text-sm mt-1">{errors.firstName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Last Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.lastName ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                        placeholder="Smith"
                      />
                      {errors.lastName && <p className="text-destructive text-sm mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  </div>
                </div>
              )}

              {/* Step 2: Project Details */}
              {currentStep === 2 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-primary mb-6">Project Details</h2>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Project Type <span className="text-destructive">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handleChange("projectType", type)}
                          className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                            formData.projectType === type
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-input bg-background text-foreground hover:border-accent"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                    {errors.projectType && <p className="text-destructive text-sm mt-1">{errors.projectType}</p>}
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Property Type <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => handleChange("propertyType", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.propertyType ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                    >
                      <option value="">Select property type</option>
                      {propertyTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.propertyType && <p className="text-destructive text-sm mt-1">{errors.propertyType}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Project Location <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => handleChange("location", e.target.value)}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.location ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                        placeholder="Manhattan, NY"
                      />
                      {errors.location && <p className="text-destructive text-sm mt-1">{errors.location}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Estimated Square Footage
                      </label>
                      <input
                        type="text"
                        value={formData.squareFootage}
                        onChange={(e) => handleChange("squareFootage", e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="2,500 sq ft"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Scope of Work */}
              {currentStep === 3 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-primary mb-2">Scope of Work</h2>
                  <p className="text-muted-foreground mb-6">Select all services that apply to your project</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {serviceOptions.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          formData.services.includes(service)
                            ? "border-accent bg-accent/10"
                            : "border-input bg-background hover:border-accent/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                              formData.services.includes(service)
                                ? "bg-accent border-accent"
                                : "border-input"
                            }`}
                          >
                            {formData.services.includes(service) && <Check className="w-4 h-4 text-accent-foreground" />}
                          </div>
                          <span className="font-medium text-foreground">{service}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  {errors.services && <p className="text-destructive text-sm">{errors.services}</p>}
                </div>
              )}

              {/* Step 4: Budget & Timeline */}
              {currentStep === 4 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-primary mb-6">Budget & Timeline</h2>
                  
                  <div className="mb-8">
                    <label className="block text-sm font-semibold text-foreground mb-4">
                      Estimated Budget: ${formData.budget.toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="10000"
                      max="1000000"
                      step="10000"
                      value={formData.budget}
                      onChange={(e) => handleChange("budget", parseInt(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>$10K</span>
                      <span>$500K</span>
                      <span>$1M+</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Preferred Timeline <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => handleChange("timeline", e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.timeline ? "border-destructive" : "border-input"} bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent`}
                    >
                      <option value="">Select timeline</option>
                      {timelineOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    {errors.timeline && <p className="text-destructive text-sm mt-1">{errors.timeline}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Preferred Start Date
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleChange("startDate", e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
              )}

              {/* Step 5: Additional Notes */}
              {currentStep === 5 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold text-primary mb-6">Additional Information</h2>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Tell us more about your project
                    </label>
                    <textarea
                      value={formData.additionalNotes}
                      onChange={(e) => handleChange("additionalNotes", e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                      placeholder="Please provide any additional details that will help us better understand your project needs..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      How did you hear about us?
                    </label>
                    <select
                      value={formData.hearAboutUs}
                      onChange={(e) => handleChange("hearAboutUs", e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Select an option</option>
                      <option value="Search Engine">Search Engine (Google, Bing, etc.)</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Referral">Friend/Family Referral</option>
                      <option value="Advertisement">Advertisement</option>
                      <option value="Previous Client">Previous Client</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                    <p className="text-sm text-foreground">
                      <strong>What happens next?</strong><br />
                      Our team will review your quote request and contact you within 24-48 hours to discuss your project in detail and provide a comprehensive quote.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                {currentStep > 1 && (
                  <ButtonEnhanced type="button" variant="outline" size="lg" onClick={handleBack}>
                    <ChevronLeft className="w-5 h-5 mr-2" />
                    Back
                  </ButtonEnhanced>
                )}
                
                <div className={currentStep === 1 ? "ml-auto" : ""}>
                  {currentStep < 5 ? (
                    <ButtonEnhanced type="button" variant="accent" size="lg" onClick={handleNext}>
                      Next
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </ButtonEnhanced>
                  ) : (
                    <ButtonEnhanced type="submit" variant="accent" size="lg">
                      <Check className="w-5 h-5 mr-2" />
                      Submit Quote Request
                    </ButtonEnhanced>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
