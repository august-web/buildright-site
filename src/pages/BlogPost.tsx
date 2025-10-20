import { Link, useParams } from "react-router-dom";
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { ButtonEnhanced } from "@/components/ui/button-enhanced";

const BlogPost = () => {
  const { id } = useParams();

  const posts: Record<string, any> = {
    "1": {
      title: "10 Modern Construction Trends Shaping 2025",
      category: "Trends",
      date: "March 15, 2025",
      author: "Michael Chen",
      authorBio: "CEO & Founder with 35 years in construction industry",
      readTime: "8 min read",
      content: `
        <p>The construction industry is experiencing a remarkable transformation in 2025, driven by technological innovation, sustainability concerns, and changing client expectations. As leaders in the field, we're witnessing firsthand how these trends are reshaping the way we build.</p>

        <h2>1. AI-Powered Project Management</h2>
        <p>Artificial intelligence is revolutionizing how we plan and execute construction projects. From predictive analytics that anticipate delays to machine learning algorithms that optimize resource allocation, AI is making projects more efficient and cost-effective than ever before.</p>

        <h2>2. Sustainable Building Materials</h2>
        <p>The push for sustainability has led to exciting developments in building materials. We're seeing increased use of cross-laminated timber (CLT), recycled steel, and innovative composites that offer superior performance while reducing environmental impact.</p>

        <h2>3. Modular and Prefabricated Construction</h2>
        <p>Modular construction continues to gain traction, offering faster build times, reduced waste, and improved quality control. Factory-built components are becoming increasingly sophisticated, allowing for more complex and customized designs.</p>

        <h2>4. Building Information Modeling (BIM)</h2>
        <p>BIM technology has evolved beyond simple 3D modeling. Today's BIM systems integrate with IoT sensors, provide real-time project updates, and enable seamless collaboration between all stakeholders.</p>

        <h2>5. Green Building Certifications</h2>
        <p>LEED, WELL, and other green building certifications are no longer optional extras. Clients increasingly demand sustainable buildings, and these certifications provide a framework for achieving environmental goals.</p>

        <h2>Conclusion</h2>
        <p>These trends represent more than just technological advancement; they reflect a fundamental shift in how we think about construction. By embracing these innovations, we're building a more sustainable, efficient, and resilient built environment.</p>
      `,
    },
    "2": {
      title: "Sustainable Building Materials: A Comprehensive Guide",
      category: "Sustainability",
      date: "March 10, 2025",
      author: "Sarah Johnson",
      authorBio: "Chief Operating Officer specializing in sustainable construction",
      readTime: "12 min read",
      content: `
        <p>Sustainability has moved from a nice-to-have to an essential consideration in modern construction. The materials we choose have a profound impact on both the environment and the long-term performance of our buildings.</p>

        <h2>Why Sustainable Materials Matter</h2>
        <p>The construction industry accounts for nearly 40% of global carbon emissions. By choosing sustainable materials, we can significantly reduce this environmental footprint while creating healthier spaces for occupants.</p>

        <h2>Top Sustainable Building Materials</h2>

        <h3>Bamboo</h3>
        <p>Bamboo grows incredibly fast, making it a highly renewable resource. It's stronger than many traditional hardwoods and can be used for flooring, cabinetry, and even structural elements.</p>

        <h3>Recycled Steel</h3>
        <p>Steel is one of the most recycled materials on earth. Using recycled steel reduces energy consumption by 75% compared to producing new steel from raw materials.</p>

        <h3>Reclaimed Wood</h3>
        <p>Reclaimed wood offers unique character while preventing deforestation. Each piece tells a story and brings warmth and authenticity to any space.</p>

        <h3>Cork</h3>
        <p>Harvested from cork oak trees without harming them, cork is renewable, naturally insulating, and antimicrobial. It's perfect for flooring and wall coverings.</p>

        <h2>Making the Right Choices</h2>
        <p>When selecting sustainable materials, consider the entire lifecycle: sourcing, manufacturing, transportation, installation, maintenance, and eventual disposal or recycling.</p>
      `,
    },
    "3": {
      title: "How to Plan a Successful Renovation Project",
      category: "Tips",
      date: "March 5, 2025",
      author: "David Martinez",
      authorBio: "Lead Architect with expertise in renovation projects",
      readTime: "10 min read",
      content: `
        <p>Renovation projects can transform your space and add significant value to your property. However, without proper planning, they can quickly become overwhelming. Here's your comprehensive guide to planning a successful renovation.</p>

        <h2>Step 1: Define Your Goals</h2>
        <p>Start by clearly articulating what you want to achieve. Are you renovating for functionality, aesthetics, increased home value, or a combination of these factors?</p>

        <h2>Step 2: Set a Realistic Budget</h2>
        <p>Include a 15-20% contingency for unexpected issues. Research costs thoroughly and get multiple quotes from contractors.</p>

        <h2>Step 3: Hire the Right Professionals</h2>
        <p>Invest time in finding qualified contractors, architects, and designers. Check references, view past work, and ensure proper licensing and insurance.</p>

        <h2>Step 4: Obtain Necessary Permits</h2>
        <p>Don't skip this crucial step. Unpermitted work can lead to fines, difficulty selling your home, and potential safety issues.</p>

        <h2>Step 5: Create a Timeline</h2>
        <p>Work with your contractor to establish realistic timeframes. Factor in lead times for materials and potential delays.</p>

        <h2>Step 6: Prepare for Disruption</h2>
        <p>Renovation means dust, noise, and temporary inconvenience. Plan accordingly, especially if you're living in the space during construction.</p>

        <h2>Common Pitfalls to Avoid</h2>
        <ul>
          <li>Underestimating costs and timeframes</li>
          <li>Making major changes mid-project</li>
          <li>Choosing trendy over timeless design</li>
          <li>Ignoring structural or systems issues</li>
          <li>Not communicating regularly with your contractor</li>
        </ul>
      `,
    },
  };

  const post = posts[id || "1"] || posts["1"];

  const relatedPosts = [
    { id: "2", title: "Sustainable Building Materials Guide", category: "Sustainability" },
    { id: "3", title: "How to Plan a Successful Renovation Project", category: "Tips" },
    { id: "4", title: "The Rise of Smart Homes", category: "Trends" },
  ].filter(p => p.id !== id);

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-8">
              <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-4">
                {post.category}
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">{post.title}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="mb-8 rounded-xl overflow-hidden">
              <div className="w-full h-[400px] bg-gradient-accent"></div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
              <span className="text-sm font-semibold text-foreground">Share:</span>
              <button className="w-10 h-10 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div 
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                color: "hsl(var(--foreground))",
              }}
            />

            {/* Author Bio */}
            <div className="bg-muted rounded-xl p-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-full bg-gradient-accent flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">About {post.author}</h3>
                  <p className="text-muted-foreground">{post.authorBio}</p>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.id}`}
                    className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-medium transition-all"
                  >
                    <div className="h-40 bg-gradient-accent"></div>
                    <div className="p-4">
                      <span className="text-xs text-accent font-semibold">{relatedPost.category}</span>
                      <h4 className="font-bold text-foreground mt-2 group-hover:text-accent transition-colors">
                        {relatedPost.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get expert guidance and a free quote for your construction or renovation project.
          </p>
          <Link to="/quote">
            <ButtonEnhanced variant="accent" size="lg">
              Get Free Quote
            </ButtonEnhanced>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
