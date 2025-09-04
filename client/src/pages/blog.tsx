import { useState } from "react";
import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blogPosts, blogCategories } from "../data/blog";

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPosts = activeCategory === "all" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);

  const handlePostClick = (postId: string) => {
    // TODO: Navigate to individual blog post page
    console.log(`Clicked blog post: ${postId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-foreground">Blog</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground" data-testid="heading-page-title">
            Blog
          </h1>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8" data-testid="heading-featured">
              Featured
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <Card 
                  key={post.id} 
                  className={`overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group ${
                    index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                  }`}
                  onClick={() => handlePostClick(post.id)}
                  data-testid={`card-featured-${post.id}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                        index === 0 ? 'h-96' : 'h-48'
                      }`}
                      data-testid={`img-featured-${post.id}`}
                    />
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground" data-testid={`badge-featured-${post.id}`}>
                      Featured
                    </Badge>
                  </div>
                  <CardContent className={`p-6 ${index === 0 ? 'space-y-4' : 'space-y-3'}`}>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span data-testid={`text-featured-date-${post.id}`}>{post.date}</span>
                    </div>
                    <h3 className={`font-semibold text-foreground line-clamp-3 ${
                      index === 0 ? 'text-2xl' : 'text-lg'
                    }`} data-testid={`text-featured-title-${post.id}`}>
                      {post.title}
                    </h3>
                    {index === 0 && (
                      <p className="text-muted-foreground line-clamp-3" data-testid={`text-featured-excerpt-${post.id}`}>
                        {post.excerpt}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted/30 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((category) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="grid-blog-posts">
            {filteredPosts.map((post) => (
              <Card 
                key={post.id} 
                className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group" 
                onClick={() => handlePostClick(post.id)}
                data-testid={`card-blog-${post.id}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-blog-${post.id}`}
                  />
                  {post.featured && (
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs" data-testid={`badge-blog-featured-${post.id}`}>
                      Featured
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <span data-testid={`text-blog-date-${post.id}`}>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span className="capitalize" data-testid={`text-blog-category-${post.id}`}>{post.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2" data-testid={`text-blog-title-${post.id}`}>
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4" data-testid={`text-blog-excerpt-${post.id}`}>
                    {post.excerpt}
                  </p>
                  <Button variant="outline" size="sm" data-testid={`button-read-more-${post.id}`}>
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg" data-testid="text-no-posts">
                No blog posts found in this category.
              </p>
            </div>
          )}

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button variant="outline" data-testid="button-load-more">
              Load More
            </Button>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971585857688?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default BlogPage;