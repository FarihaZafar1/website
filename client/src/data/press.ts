export interface PressArticle {
  id: string;
  title: string;
  publication: string;
  excerpt: string;
  image: string;
  publicationLogo: string;
  date: string;
  url: string;
}

export const pressArticles: PressArticle[] = [
  {
    id: "vogue-pampering-places",
    title: "One of Dubai's premier spots for all things aesthetics, MEDX Clinic has long been established in Jumeirah.",
    publication: "Vogue",
    excerpt: "8 pampering places to get a facial in Dubai",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2025",
    url: "https://whatson.ae/2024/06/8-pampering-places-to-get-a-facial-in-dubai/"
  },
  {
    id: "harpers-bazaar-facials",
    title: "13 Of The Best Facials In Dubai",
    publication: "Harper's Bazaar Arabia",
    excerpt: "Discover the best facial treatments available in Dubai, including MEDX Clinic's signature treatments.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2025",
    url: "https://www.harpersbazaararabia.com/beauty/best-facials-in-dubai"
  },
  {
    id: "emirates-woman-juvederm",
    title: "Is this glow-boosting skincare injectable treatment for you? Here's all you need to know",
    publication: "Emirates Woman",
    excerpt: "Expert insights on Juvederm Volite and other glow-boosting injectable treatments available in Dubai.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2025",
    url: "https://emirateswoman.com/juvederm-volite-glow-boosting-injectable-review/"
  },
  {
    id: "emirates-woman-skincare-first",
    title: "This Dubai-based aesthetic expert discusses a skincare first approach",
    publication: "Emirates Woman",
    excerpt: "Learn about the importance of prioritizing skincare in your aesthetic journey from MEDX Clinic experts.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2025",
    url: "https://emirateswoman.com/this-dubai-based-aesthetic-expert-discusses-a-skincare-first-approach/"
  },
  {
    id: "whatson-summer-treatments",
    title: "6 Dubai spa treatments to book around your summer travels",
    publication: "What's On",
    excerpt: "Perfect treatments to book before and after your summer travels to maintain your glow.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2023",
    url: "https://whatson.ae/2023/06/6-dubai-spa-treatments-to-book-around-your-summer-travels/"
  },
  {
    id: "mille-bbl-therapy",
    title: "Everything you need to know about Broadband Light Therapy",
    publication: "Mille World",
    excerpt: "A comprehensive guide to BBL Forever Young treatment and its benefits for skin rejuvenation.",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2023",
    url: "https://www.milleworld.com/forever-young-bbl-treatment-review/"
  },
  {
    id: "cosmopolitan-microneedling",
    title: "Microneedling with stems cells",
    publication: "Cosmopolitan ME",
    excerpt: "Discover the revolutionary combination of microneedling with stem cell therapy for ultimate skin regeneration.",
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2023",
    url: "https://www.cosmopolitanme.com/beauty/microneedling-with-stems-cells"
  },
  {
    id: "huda-beauty-plastic-surgery",
    title: "Plastic Surgery Dos And Don'ts: How To Not Get Botched!",
    publication: "Huda Beauty",
    excerpt: "Essential guide to plastic surgery safety and choosing the right surgeon for your aesthetic goals.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    publicationLogo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100",
    date: "2023",
    url: "https://hudabeauty.com/us/en_US/default/blog-plastic-surgery-dos-and-donts-how-to-not-get-botched-54429.html"
  }
];

export const pressLogos = [
  {
    name: "Harper's Bazaar",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "Vogue",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "Cosmopolitan",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "Emirates Woman",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "What's On",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "The National",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "Huda Beauty",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  },
  {
    name: "Mille World",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100"
  }
];