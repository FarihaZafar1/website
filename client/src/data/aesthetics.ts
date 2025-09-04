export interface AestheticTreatment {
  id: string;
  name: string;
  category: string;
  image: string;
  description?: string;
  featured?: boolean;
}

export interface AestheticCategory {
  id: string;
  name: string;
  description: string;
}

export const aestheticCategories: AestheticCategory[] = [
  {
    id: "all",
    name: "All Treatments",
    description: "Browse all aesthetic treatments"
  },
  {
    id: "injectables",
    name: "Injectables",
    description: "Non-surgical cosmetic treatments with injectables"
  },
  {
    id: "plastic-surgery",
    name: "Plastic Surgery",
    description: "Surgical procedures for body contouring and enhancement"
  },
  {
    id: "face",
    name: "Face",
    description: "Facial treatments and rejuvenation procedures"
  },
  {
    id: "body",
    name: "Body",
    description: "Body contouring and skin treatments"
  },
  {
    id: "dermatology",
    name: "Dermatology",
    description: "Medical dermatology and skin health treatments"
  },
  {
    id: "hair-regeneration",
    name: "Hair Regeneration",
    description: "Hair restoration and regeneration treatments"
  },
  {
    id: "brow-services",
    name: "Brow Services",
    description: "Eyebrow enhancement and styling services"
  }
];

export const aestheticTreatments: AestheticTreatment[] = [
  // Injectables
  {
    id: "botox",
    name: "Botox",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },
  {
    id: "dermal-fillers",
    name: "Fillers",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },
  {
    id: "skin-boosters",
    name: "Skin Boosters",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "prf-treatment",
    name: "PRF Treatment",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "prp-therapy",
    name: "PRP Treatment",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "sculptra-fillers",
    name: "Sculptra Fillers",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "fat-dissolving-injections",
    name: "Fat Burning / Fat Dissolving Injections",
    category: "injectables",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Face Treatments
  {
    id: "hydrafacial",
    name: "Facials",
    category: "face",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true
  },
  {
    id: "bbl",
    name: "BBL",
    category: "face",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "morpheus-8",
    name: "Morpheus 8",
    category: "face",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "moxi",
    name: "Moxi",
    category: "face",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "ultherapy",
    name: "Ultherapy",
    category: "face",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "hifu-skin-lifting",
    name: "HIFU Skin Lifting",
    category: "face",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "glow-forma",
    name: "Glow Forma",
    category: "face",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "infini-microneedling",
    name: "Infini Microneedling",
    category: "face",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "chemical-peels",
    name: "Chemical Peels",
    category: "face",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "coolsculpting-face",
    name: "Coolsculpting",
    category: "face",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Body Treatments
  {
    id: "btl-exilis-elite",
    name: "BTL Exilis Elite",
    category: "body",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "coolsculpting-body",
    name: "Body Contouring",
    category: "body",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "lymphatic-drainage",
    name: "Lymphatic Drainage Massage",
    category: "body",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Plastic Surgery
  {
    id: "facelift",
    name: "Facelift",
    category: "plastic-surgery",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "breast-augmentation",
    name: "Breast Augmentation",
    category: "plastic-surgery",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "tummy-tuck",
    name: "Tummy Tuck",
    category: "plastic-surgery",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "liposuction",
    name: "Liposuction",
    category: "plastic-surgery",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Dermatology
  {
    id: "acne-treatment",
    name: "Acne Treatment",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "melasma-treatment",
    name: "Melasma Treatment",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "mole-removal",
    name: "Mole Removal",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "skin-tag-removal",
    name: "Skin Tag Removal",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "wart-removal",
    name: "Wart Removal",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "tattoo-removal",
    name: "Tattoo Removal",
    category: "dermatology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Hair Regeneration
  {
    id: "hair-transplant",
    name: "Hair Transplant",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "prp-hair",
    name: "PRP",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "prf-hair",
    name: "PRF",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "mesotherapy-hair",
    name: "Mesotherapy",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "exosomes-hair",
    name: "Exosome Therapy",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "stem-cells-hair",
    name: "Hair Stem Cycle",
    category: "hair-regeneration",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },

  // Brow Services
  {
    id: "microblading",
    name: "Microblading",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "nanoblading",
    name: "Nanoblading",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "microshading",
    name: "Microshading",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "eyebrow-lamination",
    name: "Eyebrow Lamination",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "eyebrow-threading",
    name: "Eyebrow Shaping (Threading)",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "eyebrow-tinting",
    name: "Eyebrow Tinting",
    category: "brow-services",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];