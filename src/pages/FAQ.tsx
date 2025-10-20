import { useState, useEffect } from "react";
import { Search, ChevronDown, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";
import { motion } from "framer-motion";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = ["All", "General", "Pricing", "Timeline", "Process", "Materials", "Warranties"];

  const faqs = [
    {
      id: 1,
      category: "General",
      question: "What types of projects does BuildRight handle?",
      answer: "We handle a comprehensive range of projects including residential construction (custom homes, additions), commercial construction (offices, retail spaces), renovations and remodeling, industrial facilities, and design services. Our experience spans from small renovation projects to large-scale commercial developments."
    },
    {
      id: 2,
      category: "General",
      question: "What areas do you serve?",
      answer: "We primarily serve the greater New York City area, including Manhattan, Brooklyn, Queens, the Bronx, Staten Island, and parts of New Jersey and Connecticut. For larger commercial projects, we can extend our services to other regions."
    },
    {
      id: 3,
      category: "Pricing",
      question: "How much does a typical construction project cost?",
      answer: "Project costs vary significantly based on size, complexity, materials, and location. Residential projects typically range from $100-$500 per square foot, while commercial projects can range from $150-$600+ per square foot. We provide detailed, transparent quotes after assessing your specific project requirements."
    },
    {
      id: 4,
      category: "Pricing",
      question: "Do you offer financing options?",
      answer: "While we don't directly provide financing, we work with several reputable lenders and can connect you with financing options suited to your project. We're experienced in working with various payment structures and can accommodate staged payments."
    },
    {
      id: 5,
      category: "Pricing",
      question: "Are there hidden costs I should be aware of?",
      answer: "We believe in complete transparency. Our quotes include all anticipated costs, and we clearly outline any allowances or potential variables. We also recommend including a 10-15% contingency in your budget for unforeseen circumstances that may arise during construction."
    },
    {
      id: 6,
      category: "Timeline",
      question: "How long does a typical project take?",
      answer: "Timelines vary by project scope. A bathroom remodel might take 4-6 weeks, a kitchen renovation 8-12 weeks, a whole-home renovation 4-8 months, and new construction 12-18 months. We provide detailed timelines during the planning phase and keep you updated throughout the project."
    },
    {
      id: 7,
      category: "Timeline",
      question: "What factors can affect the project timeline?",
      answer: "Several factors can impact timelines including weather conditions, permit approval delays, material availability, design changes, discovery of unexpected issues (in renovations), and inspector availability. We build buffer time into our schedules and communicate proactively about any changes."
    },
    {
      id: 8,
      category: "Process",
      question: "What is your construction process?",
      answer: "Our process includes: 1) Initial consultation and site assessment, 2) Design and planning phase, 3) Detailed quote and contract, 4) Permit acquisition, 5) Pre-construction meeting, 6) Construction execution with regular updates, 7) Quality inspections, 8) Final walkthrough, and 9) Project closeout with warranties."
    },
    {
      id: 9,
      category: "Process",
      question: "How involved will I be in the project?",
      answer: "Your involvement level is up to you. We provide regular updates and require key decisions at critical milestones. We assign a dedicated project manager as your main point of contact, and you'll have access to our project management system for real-time updates."
    },
    {
      id: 10,
      category: "Process",
      question: "Do I need to obtain permits, or do you handle that?",
      answer: "We handle all permit applications and coordinate with local building departments. We're familiar with regulations across our service area and have established relationships with inspectors. All permit costs are clearly outlined in your quote."
    },
    {
      id: 11,
      category: "Process",
      question: "Can I make changes once construction has started?",
      answer: "While we can accommodate changes, they may affect timeline and budget. We provide a clear change order process that documents any modifications, associated costs, and timeline impacts before proceeding. We recommend finalizing all decisions before construction begins."
    },
    {
      id: 12,
      category: "Materials",
      question: "Can I choose my own materials and finishes?",
      answer: "Absolutely! We encourage client involvement in material selection. We can provide recommendations based on budget and performance, but ultimately you choose what goes into your space. We work with various suppliers and can accommodate most preferences."
    },
    {
      id: 13,
      category: "Materials",
      question: "Do you use sustainable building materials?",
      answer: "Yes, sustainability is a priority. We offer numerous eco-friendly options including reclaimed wood, recycled steel, low-VOC paints, energy-efficient systems, sustainable insulation, and more. We're experienced in LEED certification and green building practices."
    },
    {
      id: 14,
      category: "Materials",
      question: "What if a specific material is unavailable?",
      answer: "Supply chain issues occasionally arise. We proactively monitor lead times and suggest alternatives when necessary. Any substitutions require your approval, and we always find comparable or superior alternatives at similar price points."
    },
    {
      id: 15,
      category: "Warranties",
      question: "What warranties do you provide?",
      answer: "We provide a comprehensive warranty covering workmanship for one year after project completion. Specific materials and systems may have manufacturer warranties ranging from 1-25 years. We clearly document all applicable warranties in your final project documentation."
    },
    {
      id: 16,
      category: "Warranties",
      question: "What if there's an issue after the project is complete?",
      answer: "We stand behind our work. Contact us immediately if any issues arise. We'll assess the situation promptly and address covered items at no additional cost. For warranty claims, we typically respond within 24-48 hours."
    },
    {
      id: 17,
      category: "General",
      question: "Are you licensed and insured?",
      answer: "Yes, we are fully licensed, bonded, and insured. We carry comprehensive general liability insurance, workers' compensation, and professional liability coverage. We're happy to provide proof of insurance and licensing upon request."
    },
    {
      id: 18,
      category: "General",
      question: "How do you ensure quality and safety?",
      answer: "Quality and safety are non-negotiable. We conduct regular inspections, follow OSHA safety guidelines, use certified subcontractors, maintain clean work sites, and document everything. Our team receives ongoing safety training, and we maintain a stellar safety record."
    },
    {
      id: 19,
      category: "Process",
      question: "What happens if there's a problem during construction?",
      answer: "Transparent communication is key. If issues arise, we inform you immediately with photos, explanation, and recommended solutions. We present options with associated costs and timeline impacts, and never proceed without your approval."
    },
    {
      id: 20,
      category: "Pricing",
      question: "Can you work within my budget?",
      answer: "We're experienced in value engineering and can often find creative solutions to meet budget constraints. During initial planning, we discuss priorities and can suggest phasing or alternative approaches to achieve your goals within your budget parameters."
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-hero"></div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-10"></div>
        <div className="absolute top-1/3 left-0 w-1/3 h-1/2 bg-accent/20 blur-[150px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-primary/30 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1 bg-accent/90 text-accent-foreground text-sm font-semibold rounded-full mb-6 backdrop-blur-sm"
            >
              KNOWLEDGE CENTER
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold mb-6"
            >
              Frequently Asked <span className="text-accent">Questions</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg lg:text-xl opacity-95"
            >
              Find answers to common questions about our construction and design services
            </motion.p>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="relative py-10 bg-background border-b border-border overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-5"></div>
        <div className="absolute top-0 right-0 w-1/4 h-1/2 bg-accent/10 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for answers..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-lg shadow-soft transition-all duration-300"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-10 bg-muted border-b border-border overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-5"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-primary/10 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 10 }}
                transition={{ duration: 0.3, delay: 0.4 + (index * 0.05) }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground shadow-glow-sm"
                    : "bg-card/80 backdrop-blur-sm text-foreground hover:bg-accent/10 hover:scale-105"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="relative py-20 bg-background overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-5"></div>
        <div className="absolute top-1/4 right-0 w-1/3 h-1/3 bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-1/4 left-0 w-1/3 h-1/3 bg-accent/10 blur-[120px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-5">
                {filteredFaqs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className="bg-card/80 backdrop-blur-sm rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-medium hover:border-border transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/30 transition-all duration-300"
                    >
                      <div className="flex-1 pr-4">
                        <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-2">{faq.category}</span>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">{faq.question}</h3>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-accent/10 transition-all duration-300 ${
                        openItems.includes(faq.id) ? "bg-accent" : ""
                      }`}>
                        <ChevronDown 
                          className={`w-5 h-5 ${
                            openItems.includes(faq.id) ? "text-accent-foreground rotate-180" : "text-accent"
                          } flex-shrink-0 transition-transform duration-300`}
                        />
                      </div>
                    </button>
                    {openItems.includes(faq.id) && (
                      <div className="px-6 pb-6 pt-2 animate-fade-in">
                        <div className="border-t border-border/30 pt-4 mt-1"></div>
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-card/80 backdrop-blur-sm rounded-xl shadow-soft border border-border/50">
                <HelpCircle className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">No FAQs found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted via-muted to-background"></div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-10"></div>
        <div className="absolute top-1/3 right-0 w-1/3 h-1/2 bg-accent/20 blur-[150px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-primary/30 blur-[100px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl shadow-strong border border-border/50 p-8 lg:p-12 text-center">
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1 bg-primary/90 text-primary-foreground text-sm font-semibold rounded-full mb-6 backdrop-blur-sm"
              >
                NEED MORE HELP?
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-3xl lg:text-4xl font-bold text-primary mb-4"
              >
                Still Have <span className="text-accent">Questions?</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
              >
                Can't find the answer you're looking for? Our team is here to help you with any questions about your project.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link to="/contact">
                  <ButtonEnhanced variant="accent" size="lg" className="shadow-glow-accent">
                    Contact Us
                  </ButtonEnhanced>
                </Link>
                <Link to="/quote">
                  <ButtonEnhanced variant="outline" size="lg" className="hover:bg-accent/10">
                    Get Free Quote
                  </ButtonEnhanced>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
