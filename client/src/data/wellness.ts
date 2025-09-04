export interface WellnessTreatment {
  id: string;
  name: string;
  category: string;
  image: string;
  description?: string;
  featured?: boolean;
}

export interface WellnessCategory {
  id: string;
  name: string;
  description: string;
}

export const wellnessCategories: WellnessCategory[] = [
  {
    id: "all",
    name: "All Treatments",
    description: "Browse all wellness treatments"
  },
  {
    id: "anti-ageing",
    name: "Anti Ageing",
    description: "Regenerative and anti-aging therapies"
  },
  {
    id: "iv-therapy",
    name: "IV Therapy",
    description: "Intravenous vitamin and nutrient therapies"
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    description: "Physical therapy and rehabilitation services"
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    description: "Health testing and diagnostic services"
  }
];

export const wellnessTreatments: WellnessTreatment[] = [
  // Anti-Aging
  {
    id: "stem-cell-therapy",
    name: "Stem Cell Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },
  {
    id: "exosome-therapy",
    name: "Exosome Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },
  {
    id: "peptide-therapy",
    name: "Peptide Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "red-light-therapy",
    name: "Red Light Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "cryotherapy",
    name: "Cryotherapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "ozone-therapy",
    name: "Ozone Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "eboo-therapy",
    name: "Eboo Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "hormone-replacement-therapy",
    name: "Hormone Replacement Therapy",
    category: "anti-ageing",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },

  // IV Therapy
  {
    id: "iv-drip-therapy",
    name: "IV Drip Therapy",
    category: "iv-therapy",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "nad-therapy",
    name: "NAD + Therapy",
    category: "iv-therapy",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "iv-therapy-home",
    name: "IV Therapy Home Service",
    category: "iv-therapy",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Physiotherapy
  {
    id: "deep-tissue-release",
    name: "Deep Tissue Release",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "trigger-point-release",
    name: "Trigger Point Release",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "lymphatic-drainage-massage",
    name: "Lymphatic Drainage Massage",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "post-surgery-therapy",
    name: "Post Surgery Therapy",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "cupping-therapy",
    name: "Cupping Therapy",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "chiropractic-treatment",
    name: "Chiropractic Treatment",
    category: "physiotherapy",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Diagnostics
  {
    id: "functional-consults",
    name: "Functional Consults & Testing",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "blood-tests",
    name: "Blood Tests",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "dna-testing",
    name: "DNA Testing",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "oligoscan",
    name: "Oligoscan",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "food-intolerance",
    name: "Food Intolerance",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "microbiome-test",
    name: "Gut Work (Neo Science) GUT MICROBIOME",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "weight-loss-program",
    name: "Weight Loss Program",
    category: "diagnostics",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];