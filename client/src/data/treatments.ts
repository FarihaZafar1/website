export interface Treatment {
  id: string;
  name: string;
  category: string;
  image: string;
  packages: Array<{
    count: number;
    discount: string;
    label: string;
  }>;
}

export const treatments: Treatment[] = [
  {
    id: "hydrafacial",
    name: "Hydrafacial",
    category: "glow",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "aquagold",
    name: "Aquagold",
    category: "glow",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "stemcell",
    name: "StemCell Infusion",
    category: "regenerate",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "moxi",
    name: "Moxi",
    category: "enhance",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "bbl",
    name: "BBL",
    category: "enhance",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "morpheus8",
    name: "Morpheus 8",
    category: "restore",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 2, discount: "10% Off", label: "Pack of 2" },
      { count: 4, discount: "20% Off", label: "Pack of 4" }
    ]
  },
  {
    id: "infini",
    name: "Infini",
    category: "restore",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 2, discount: "10% Off", label: "Pack of 2" },
      { count: 4, discount: "20% Off", label: "Pack of 4" }
    ]
  },
  {
    id: "hifu",
    name: "HIFU",
    category: "define",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "venus",
    name: "Venus Legacy",
    category: "define",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "prpface",
    name: "PRP/PRF Face",
    category: "regenerate",
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 2, discount: "vial (10%) Off", label: "Pack of 2" },
      { count: 4, discount: "vial (20%) Off", label: "Pack of 4" }
    ]
  },
  {
    id: "profhilo",
    name: "Profhilo",
    category: "enhance",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 2, discount: "vial (10%) Off", label: "Pack of 2" },
      { count: 4, discount: "vial (20%) Off", label: "Pack of 4" }
    ]
  },
  {
    id: "sculptra",
    name: "Sculptra",
    category: "define",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 2, discount: "vial (10%) Off", label: "Pack of 2" },
      { count: 4, discount: "vial (20%) Off", label: "Pack of 4" }
    ]
  },
  {
    id: "prphair",
    name: "PRP/PRF Hair",
    category: "revitalize",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  },
  {
    id: "exosomes",
    name: "Exosomes (AnteAge/ASCE)",
    category: "regenerate",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    packages: [
      { count: 3, discount: "15% Off", label: "Pack of 3" },
      { count: 6, discount: "25% Off", label: "Pack of 6" }
    ]
  }
];

export const categories = [
  { id: "all", name: "All Treatments" },
  { id: "glow", name: "Glow" },
  { id: "enhance", name: "Enhance" },
  { id: "restore", name: "Restore" },
  { id: "define", name: "Define" },
  { id: "revitalize", name: "Revitalize" },
  { id: "regenerate", name: "Regenerate" }
];

export const combinationPackages = [
  {
    id: "hydrafacial-combos",
    name: "Hydrafacial",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    tags: ["Glow", "Enhance", "Define", "Rejuvenate"],
    combinations: [
      "Hydrafacial + Mesotherapy",
      "Hydrafacial + PCA",
      "Hydrafacial + Skinceuticals",
      "Hydrafacial + ZO Obagi",
      "Hydrafacial + Exosomes",
      "Hydrafacial + Stem Cells",
      "Hydrafacial + Aquagold",
      "Hydrafacial + DMK 1",
      "Hydrafacial + DMK 1,2",
      "Hydrafacial + DMK 1,2,3",
      "Hydrafacial + BBL Forever Clear",
      "Hydrafacial + BBL Forever Young",
      "Hydrafacial + BTL",
      "Hydrafacial + HIFU"
    ]
  },
  {
    id: "morpheus-combos",
    name: "Morpheus Full Face",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    tags: ["Restore"],
    combinations: [
      "Morpheus Full Face + Mesotherapy",
      "Morpheus Full Face + Stem Cells",
      "Morpheus Full Face + Exosomes"
    ]
  },
  {
    id: "infini-combos",
    name: "Infini Full Face",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    tags: ["Restore"],
    combinations: [
      "Infini Full Face + Mesotherapy",
      "Infini Full Face + Stem Cells",
      "Infini Full Face + Exosomes"
    ]
  },
  {
    id: "bbl-combos",
    name: "Broad Band Laser (BBL)",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    tags: ["Enhance"],
    combinations: [
      "BBL Joule + Moxi",
      "BBL Forever Young + Hydrafacial",
      "BBL Hero + Hydrafacial"
    ]
  },
  {
    id: "facial-combos",
    name: "Deep Cleansing Facial",
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
    tags: ["Rejuvenate"],
    combinations: [
      "Deep Cleansing Facial + Mesotherapy",
      "Deep Cleansing Facial + PCA",
      "Deep Cleansing Facial + Skinceuticals",
      "Deep Cleansing Facial + ZO Obagi"
    ]
  }
];

export const instagramPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    caption: "Sculpt, tighten, and glow — the Forma way. Our skilled therapist performs our signature Glow Forma facial...",
    date: "2 days ago",
    likes: 156,
    comments: 23
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    caption: "Summer skin is calling for a HydraFacial! With the heat, AC dryness, sweat, makeup buildup...",
    date: "5 days ago",
    likes: 203,
    comments: 45
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    caption: "Curious how PRF hair treatments actually work? Watch as our patient experiences this non-surgical...",
    date: "1 week ago",
    likes: 187,
    comments: 34
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    caption: "Refresh, renew, and reveal your best skin yet! Our Deep Cleansing Facial combines gentle exfoliation...",
    date: "1 week ago",
    likes: 142,
    comments: 19
  }
];
