export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  featured?: boolean;
}

export interface BlogCategory {
  id: string;
  name: string;
}

export const blogCategories: BlogCategory[] = [
  { id: "all", name: "All" },
  { id: "aesthetics", name: "Aesthetics" },
  { id: "wellness", name: "Wellness" }
];

export const blogPosts: BlogPost[] = [
  {
    id: "face-contouring-guide",
    title: "Dubai is the world hub for beauty and innovation, where facial attractiveness is as desirable...",
    excerpt: "Dubai is the world hub for beauty and innovation, where facial attractiveness is as desirable as career success. In this comprehensive guide, we explore the latest face contouring techniques that define modern beauty standards.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "August 27, 2025",
    category: "aesthetics",
    featured: true
  },
  {
    id: "summer-body-guide-dubai",
    title: "The Real Summer Body Guide for Dubai",
    excerpt: "Summer in Dubai is no joke. Temperatures regularly exceed 45°C and humidity sticks to your skin like an unwelcome guest. Here's your complete guide to achieving your best summer body.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "July 2, 2025",
    category: "wellness",
    featured: true
  },
  {
    id: "aesthetic-treatments-booking",
    title: "8 Aesthetic Treatments Worth Booking",
    excerpt: "This summer, the aesthetic scene is all about precision. Whether you're planning poolside brunches or preparing for special events, these treatments will help you look and feel your best.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "June 25, 2025",
    category: "aesthetics",
    featured: true
  },
  {
    id: "hydrafacial-benefits",
    title: "The Ultimate Guide to HydraFacial: Why It's Dubai's Favorite Treatment",
    excerpt: "Discover why HydraFacial has become the go-to treatment for Dubai residents seeking instant skin transformation and long-lasting results.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "June 15, 2025",
    category: "aesthetics"
  },
  {
    id: "wellness-trends-2025",
    title: "Top Wellness Trends in Dubai for 2025",
    excerpt: "From IV therapy to stem cell treatments, explore the cutting-edge wellness trends that are revolutionizing health and longevity in Dubai.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "June 10, 2025",
    category: "wellness"
  },
  {
    id: "morpheus8-explained",
    title: "Morpheus8: The Future of Skin Tightening",
    excerpt: "Learn everything you need to know about Morpheus8, the revolutionary microneedling treatment that's changing the face of skin rejuvenation.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "May 28, 2025",
    category: "aesthetics"
  },
  {
    id: "iv-therapy-benefits",
    title: "IV Therapy: Your Path to Optimal Wellness",
    excerpt: "Discover how IV therapy can boost your energy, enhance your immune system, and improve your overall well-being in just one session.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "May 20, 2025",
    category: "wellness"
  },
  {
    id: "botox-myths-facts",
    title: "Botox: Separating Myths from Facts",
    excerpt: "Get the truth about Botox treatments, common misconceptions, and what you can really expect from this popular aesthetic procedure.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "May 15, 2025",
    category: "aesthetics"
  }
];