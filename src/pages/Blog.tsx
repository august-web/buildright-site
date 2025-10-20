import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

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
      <section className="py-16 lg:py-24 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Blog</h1>
            <p className="text-lg lg:text-xl opacity-95">
              Expert insights, industry trends, and practical tips for your construction projects
            </p>
          </div>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-foreground hover:bg-muted-foreground/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {filteredPosts.length > 0 ? (
                <div className="space-y-8">
                  {filteredPosts.map((post, index) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.id}`}
                      className={`group block bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 ${
                        index === 0 ? "lg:col-span-2" : ""
                      }`}
                    >
                      <div className={index === 0 ? "md:flex" : ""}>
                        <div className={`${index === 0 ? "md:w-1/2" : ""} h-64 bg-gradient-accent`}></div>
                        <div className={`p-8 ${index === 0 ? "md:w-1/2" : ""}`}>
                          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">
                              {post.category}
                            </span>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{post.date}</span>
                            </div>
                            <span>{post.readTime}</span>
                          </div>
                          <h3 className={`font-bold text-foreground mb-3 group-hover:text-accent transition-colors ${
                            index === 0 ? "text-3xl" : "text-2xl"
                          }`}>
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <User className="w-4 h-4" />
                              <span>{post.author}</span>
                            </div>
                            <span className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                              Read More <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card rounded-xl">
                  <p className="text-muted-foreground text-lg">No articles found matching your search.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Recent Posts */}
                <div className="bg-card rounded-xl p-6 shadow-soft">
                  <h3 className="text-xl font-bold text-primary mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentPosts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.id}`}
                        className="block group"
                      >
                        <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-1">
                          {post.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{post.date}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div className="bg-card rounded-xl p-6 shadow-soft">
                  <h3 className="text-xl font-bold text-primary mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.filter(c => c !== "All").map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className="block w-full text-left px-4 py-2 rounded-lg text-foreground hover:bg-accent/10 hover:text-accent transition-colors"
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="bg-card rounded-xl p-6 shadow-soft">
                  <h3 className="text-xl font-bold text-primary mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-muted text-foreground text-sm rounded-full hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
