import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ArrowRight, BookOpen, Tag } from "lucide-react";
import { motion } from "framer-motion";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = ["All", "Trends", "Sustainability", "Tips", "Case Studies", "Industry News"];

  const blogPosts = [
    {
      id: 1,
      title: "10 Modern Construction Trends Shaping 2025",
      excerpt: "Discover the latest innovations transforming the construction industry this year, from AI-powered project management to sustainable building practices.",
      category: "Trends",
      date: "March 15, 2025",
      author: "Michael Chen",
      readTime: "8 min read",
    },
    {
      id: 2,
      title: "Sustainable Building Materials: A Comprehensive Guide",
      excerpt: "Learn about eco-friendly materials that reduce environmental impact without compromising quality. From recycled steel to bamboo flooring.",
      category: "Sustainability",
      date: "March 10, 2025",
      author: "Sarah Johnson",
      readTime: "12 min read",
    },
    {
      id: 3,
      title: "How to Plan a Successful Renovation Project",
      excerpt: "Essential steps and considerations for planning your home renovation from start to finish. Avoid common pitfalls and maximize your investment.",
      category: "Tips",
      date: "March 5, 2025",
      author: "David Martinez",
      readTime: "10 min read",
    },
    {
      id: 4,
      title: "The Rise of Smart Homes in Residential Construction",
      excerpt: "Exploring how integrated smart home technology is becoming standard in new construction projects, enhancing comfort and efficiency.",
      category: "Trends",
      date: "March 1, 2025",
      author: "Emily Williams",
      readTime: "7 min read",
    },
    {
      id: 5,
      title: "Case Study: Manhattan Luxury Residence Transformation",
      excerpt: "An in-depth look at how we transformed a dated Manhattan apartment into a modern luxury residence while preserving its historic character.",
      category: "Case Studies",
      date: "February 25, 2025",
      author: "Michael Chen",
      readTime: "15 min read",
    },
    {
      id: 6,
      title: "Understanding LEED Certification for Your Project",
      excerpt: "A practical guide to achieving LEED certification for your building project, including requirements, benefits, and cost considerations.",
      category: "Sustainability",
      date: "February 20, 2025",
      author: "James Thompson",
      readTime: "9 min read",
    },
    {
      id: 7,
      title: "Budget-Friendly Kitchen Renovation Ideas",
      excerpt: "Transform your kitchen without breaking the bank. Creative ideas and practical tips for affordable yet stunning kitchen updates.",
      category: "Tips",
      date: "February 15, 2025",
      author: "Lisa Rodriguez",
      readTime: "6 min read",
    },
    {
      id: 8,
      title: "The Impact of Building Codes on Construction Projects",
      excerpt: "Understanding how local building codes affect your project timeline, budget, and design choices. Expert insights for navigating regulations.",
      category: "Industry News",
      date: "February 10, 2025",
      author: "David Martinez",
      readTime: "11 min read",
    },
  ];

  const recentPosts = blogPosts.slice(0, 5);
  const tags = ["Construction", "Design", "Renovation", "Sustainability", "Smart Home", "LEED", "Budget Tips", "Modern Architecture"];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-hero"></div>
        <div className="absolute inset-0 bg-[url('/src/assets/pattern-grid.svg')] bg-repeat opacity-20"></div>
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-accent/20 blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-background/10 blur-[100px]"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-24 h-24 border border-primary-foreground/10 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border border-primary-foreground/10 rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full backdrop-blur-sm"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center text-primary-foreground"
          >
            <div className="inline-block px-3 py-1 bg-accent/90 text-accent-foreground text-xs font-semibold rounded-full mb-6">
              KNOWLEDGE CENTER
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Blog</h1>
            <p className="text-lg lg:text-xl opacity-95 mb-8">
              Expert insights, industry trends, and practical tips for your construction projects
            </p>
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-accent rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="relative py-10 bg-background border-b border-border overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/5 blur-[80px]"></div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8"
          >
            <div className="relative w-full md:w-96">
              <div className="absolute inset-0 bg-accent/5 rounded-lg blur-md -z-10 opacity-80"></div>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-input/50 bg-background/80 backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 shadow-sm"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="w-4 h-4 text-accent" />
              <span>{filteredPosts.length} articles found</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground shadow-glow-accent"
                    : "bg-muted/50 text-foreground hover:bg-muted-foreground/10 border border-border/50"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="relative py-20 bg-muted overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-8 bg-background" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}></div>
        <div className="absolute top-0 left-0 w-1/4 h-full bg-accent/5 blur-[80px]"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-full bg-primary/5 blur-[80px]"></div>
        
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              {filteredPosts.length > 0 ? (
                <div className="space-y-10">
                  {filteredPosts.map((post, index) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.id}`}
                      className={`group block bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border border-border/10 backdrop-blur-sm ${
                        index === 0 ? "lg:col-span-2" : ""
                      }`}
                    >
                      <div className={index === 0 ? "md:flex" : ""}>
                        <div className={`${index === 0 ? "md:w-1/2" : ""} h-64 bg-gradient-accent relative overflow-hidden group-hover:opacity-90 transition-opacity`}>
                          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 mix-blend-overlay"></div>
                          <div className="absolute bottom-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                            Featured
                          </div>
                        </div>
                        <div className={`p-8 ${index === 0 ? "md:w-1/2" : ""}`}>
                          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">
                              {post.category}
                            </span>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{post.date}</span>
                            </div>
                            <span className="flex items-center gap-2">
                              <BookOpen className="w-4 h-4" />
                              {post.readTime}
                            </span>
                          </div>
                          <h3 className={`font-bold text-foreground mb-3 group-hover:text-accent transition-colors ${
                            index === 0 ? "text-3xl" : "text-2xl"
                          }`}>
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-5 line-clamp-3">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                                <User className="w-4 h-4 text-accent" />
                              </div>
                              <span>{post.author}</span>
                            </div>
                            <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                              Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-card rounded-xl border border-border/10 backdrop-blur-sm">
                  <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-lg mb-2">No articles found matching your search.</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your search terms or browse by category.</p>
                </div>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="space-y-10 sticky top-24">
                {/* Recent Posts */}
                <div className="bg-card rounded-xl p-8 shadow-soft border border-border/10 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-accent/10 rounded-full blur-xl -z-10"></div>
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center">
                    <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
                    Recent Posts
                  </h3>
                  <div className="space-y-5">
                    {recentPosts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.id}`}
                        className="block group"
                      >
                        <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-1 line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{post.date}</span>
                          <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                          <span>{post.readTime}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div className="bg-card rounded-xl p-8 shadow-soft border border-border/10 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary/10 rounded-full blur-xl -z-10"></div>
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center">
                    <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
                    Categories
                  </h3>
                  <div className="space-y-3">
                    {categories.filter(c => c !== "All").map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className="block w-full text-left px-4 py-2.5 rounded-lg text-foreground hover:bg-accent/10 hover:text-accent transition-colors group flex items-center justify-between"
                      >
                        <span>{category}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="bg-card rounded-xl p-8 shadow-soft border border-border/10 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-20 h-20 bg-accent/10 rounded-full blur-xl -z-10"></div>
                  <h3 className="text-xl font-bold text-primary mb-6 flex items-center">
                    <span className="w-1.5 h-5 bg-accent rounded-full mr-2"></span>
                    Popular Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-muted/70 text-foreground text-sm rounded-full hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer flex items-center gap-1.5 border border-border/10"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
