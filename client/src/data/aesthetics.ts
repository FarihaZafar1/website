export interface AestheticTreatment {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  image: string;
  description?: string;
  featured?: boolean;
}

export interface AestheticCategory {
  id: string;
  name: string;
  description: string;
  subcategories?: AestheticCategory[];
}

export const aestheticCategories: AestheticCategory[] = [
  {
    id: "all",
    name: "All Treatments",
    description: "Browse all aesthetic treatments"
  },
  {
    id: "non-surgical",
    name: "Non-Surgical Treatments",
    description: "Aesthetic procedures that do not involve surgery",
    subcategories: [
      {
        id: "all-services",
        name: "All Services",
        description: "All non-surgical services"
      },
      {
        id: "facial-aesthetic-procedures",
        name: "Facial Aesthetic Procedures",
        description: "Non-surgical procedures for facial aesthetics"
      },
      {
        id: "skin-rejuvenation-therapies",
        name: "Skin Rejuvenation Therapies",
        description: "Therapies for skin rejuvenation"
      },
      {
        id: "body-fillers",
        name: "Body Fillers",
        description: "Fillers for body contouring and volume restoration"
      }
    ]
  },
  {
    id: "surgical",
    name: "Surgical Treatments",
    description: "Aesthetic procedures that involve surgery",
    subcategories: [
      {
        id: "face-procedures",
        name: "Face Procedures",
        description: "Surgical procedures for facial aesthetics"
      },
      {
        id: "breast-procedures",
        name: "Breast Procedures",
        description: "Surgical procedures for breast enhancement"
      },
      {
        id: "body-procedures",
        name: "Body Procedures",
        description: "Surgical procedures for body contouring"
      },
      {
        id: "genital-aesthetic-procedures",
        name: "Genital Aesthetic Procedures",
        description: "Surgical procedures for genital aesthetics"
      },
      {
        id: "fat-transfer-grafting",
        name: "Fat Transfer & Grafting",
        description: "Surgical procedures for fat transfer and grafting"
      }
    ]
  }
];



export const aestheticTreatments: AestheticTreatment[] = [
  // Injectables
  {
    id: "botox",
    name: "Botox® (Botulinum Toxin)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    featured: true,
    description: "Temporarily relaxes facial muscles to reduce the appearance of fine lines and wrinkles. • Commonly used for forehead lines, crow's feet, and frown lines.",
  },
{
    id: "dermal-fillers",
    name: "Dermal Fillers",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Injectable treatments to restore volume, contour the face, and smooth deep wrinkles. • Popular areas include cheeks, lips, chin, and jawline.",
  },
  {
    id: "lip-enhancement",
    name: "Lip Enhancement (Lip Fillers)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Plumps and defines the lips for a fuller, more youthful appearance using hyaluronic acid-based fillers. • Ideal for lip enhancement and definition.",
  },
  {
    id: "rhinoplasty",
    name: "Rhinoplasty (Nose Reshaping)",
    category: "surgical",
    subcategory: "face-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Refines the shape, size, or angle of the nose to improve facial harmony or correct breathing issues. • Concerns: Nasal hump, asymmetry, wide or drooping nose, breathing problems.",
  },
  {
    id: "blepharoplasty",
    name: "Blepharoplasty (Eyelid Surgery)",
    category: "surgical",
    subcategory: "face-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Removes excess skin, fat, or muscle from the upper or lower eyelids for a refreshed, youthful appearance. • Concerns: Droopy eyelids, under-eye bags, puffy eyes.",
  },
  {
    id: "facelift",
    name: "Facelift (Rhytidectomy)",
    category: "surgical",
    subcategory: "face-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Tightens sagging facial skin, smooths deep wrinkles, and repositions facial tissues for a more youthful contour. • Concerns: Sagging jowls, deep creases, skin laxity.",
  },
  {
    id: "brow-lift",
    name: "Brow Lift (Forehead Lift)",
    category: "surgical",
    subcategory: "face-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Elevates the brow line and smooths forehead wrinkles for a more alert and youthful look. • Concerns: Drooping eyebrows, forehead lines, frown lines.",
  },
  {
    id: "hair-transplant",
    name: "Hair Transplant",
    category: "surgical",
    subcategory: "face-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Restores natural hair growth in thinning or balding areas using hair grafts from the patient’s own scalp. Concerns: Hair loss, receding hairline, thinning crown.",
  },
  {
    id: "breast-augmentation",
    name: "Breast Augmentation",
    category: "surgical",
    subcategory: "breast-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Enhances breast volume and shape using silicone or saline implants or fat transfer. • Concerns: Small breasts, asymmetry, volume loss post-pregnancy.",
  },
  {
    id: "breast-reduction",
    name: "Breast Reduction",
    category: "surgical",
    subcategory: "breast-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Removes excess breast tissue and reshapes the breasts for better proportion and comfort. • Concerns: Back/neck pain, overly large breasts, physical discomfort.",
  },
  {
    id: "breast-lift",
    name: "Breast Lift (Mastopexy)",
    category: "surgical",
    subcategory: "breast-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Lifts and reshapes sagging breasts, often combined with implants or reduction. • Concerns: Drooping, stretched skin, loss of firmness.",
  },
  {
    id: "liposuction",
    name: "Liposuction",
    category: "surgical",
    subcategory: "body-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Removes stubborn fat deposits from targeted areas such as the abdomen, thighs, arms, or back. • Concerns: Localized fat, body contouring.",
  },
  {
    id: "brazilian-butt-lift",
    name: "Brazilian Butt Lift (BBL)",
    category: "surgical",
    subcategory: "body-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Enhances buttock volume and shape using fat transferred from other areas of the body. • Concerns: Flat buttocks, lack of volume or contour.",
  },
  {
    id: "tummy-tuck",
    name: "Tummy Tuck (Abdominoplasty)",
    category: "surgical",
    subcategory: "body-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Removes excess skin and fat from the abdomen while tightening weakened abdominal muscles. • Concerns: Loose skin, post-pregnancy body, stretch marks.",
  },
  {
    id: "thigh-arm-lift",
    name: "Thigh or Arm Lift",
    category: "surgical",
    subcategory: "body-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Removes sagging skin and reshapes the contours of the thighs or upper arms. • Concerns: Skin laxity, post-weight loss contouring.",
  },
  {
    id: "labiaplasty",
    name: "Labiaplasty",
    category: "surgical",
    subcategory: "genital-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Reshapes or reduces the size of the labia minora for comfort and aesthetic balance. • Concerns: Enlarged labia, discomfort during physical activities.",
  },
  {
    id: "penoplasty",
    name: "Penoplasty (Penis Enlargement Surgery)",
    category: "surgical",
    subcategory: "genital-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Increases length or girth through surgical techniques or fat transfer. • Concerns: Penis size enhancement for aesthetic or psychological reasons.",
  },
  {
    id: "fat-transfer-grafting",
    name: "Autologous Fat Transfer",
    category: "surgical",
    subcategory: "fat-transfer-grafting",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Fat is harvested from one area of the body (e.g., abdomen), purified, and injected into areas needing volume such as face, breasts, hands, or buttocks. Concerns: Volume loss, hollow cheeks, aging hands, natural augmentation.",
  },
  
  
  {
    id: "thread-lift",
    name: "Thread Lift (PDO Threads)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A non-surgical facelift using dissolvable threads to lift and tighten sagging skin around the face and neck. • Provides immediate lifting effect with gradual improvement."
  },
  {
    id: "jawline-contouring",
    name: "Jawline Contouring (Filler or Botox)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Enhances and defines the jawline or slims it with masseter Botox depending on desired outcome. • Creates a more sculpted facial profile."
  },
  {
    id: "tear-trough-filler",
    name: "Tear Trough Filler",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Filler injected under the eyes to reduce dark circles, hollowness, and tired appearance. • Creates a refreshed, youthful look."
  },
  {
    id: "skin-boosters",
    name: "Skin Boosters (e.g., Profhilo®, Jalupro, Revitrane)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Hydrating micro-injections that improve skin texture, elasticity, and glow by stimulating collagen production. • Includes Profhilo®, Jalupro, and Revitrane.",
  },
  {
    id: "prp-therapy",
    name: "PRP Therapy (Platelet-Rich Plasma)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A natural regenerative treatment using your own blood to stimulate collagen, improve skin texture, and reduce signs of aging. • Promotes natural healing and rejuvenation.",
  },
  {
    id: "microneedling",
    name: "Microneedling (Collagen Induction Therapy)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Fine needles create micro-injuries in the skin to stimulate collagen, improve scars, wrinkles, and overall skin tone. • Also known as Collagen Induction Therapy.",
  },
  {
    id: "rf-microneedling",
    name: "RF Microneedling (Radiofrequency)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Combines microneedling with radiofrequency energy for enhanced skin tightening and rejuvenation. • Provides superior results for skin firmness.",
  },
  {
    id: "chemical-peels",
    name: "Chemical Peels",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A solution is applied to exfoliate and remove dead skin cells, improving tone, texture, acne, and pigmentation. • Multiple depths available for different skin concerns.",
  },
  {
    id: "hydrafacial",
    name: "HydraFacial®",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A medical-grade facial that cleanses, extracts, exfoliates, and hydrates the skin in a single treatment. • Instant results with no downtime.",
  },
  {
    id: "carbon-laser-facial",
    name: "Carbon Laser Facial (Hollywood Peel)",
    category: "non-surgical",
    subcategory: "facial-aesthetic-procedures",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A gentle laser treatment that exfoliates, brightens, and tightens the skin. • Ideal for acne-prone or dull skin, also known as Hollywood Peel.",
  },
  {
    id: "mesotherapy",
    name: "Mesotherapy",
    category: "non-surgical",
    subcategory: "skin-rejuvenation-therapies",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Superficial injections of vitamins, enzymes, and hyaluronic acid to rejuvenate and tighten the skin. • Improves skin quality and hydration."
  },
  {
    id: "laser-pigmentation-removal",
    name: "Laser Pigmentation Removal",
    category: "non-surgical",
    subcategory: "skin-rejuvenation-therapies",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Targets and breaks down melanin to treat sunspots, freckles, and hyperpigmentation. • Effective for age spots and sun damage."
  },
  {
    id: "oxygeneo-facial",
    name: "OxyGeneo™ Facial",
    category: "non-surgical",
    subcategory: "skin-rejuvenation-therapies",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "A 3-in-1 facial that exfoliates, infuses, and oxygenates the skin, enhancing radiance and hydration. • Suitable for all skin types."
  },
  {
    id: "led-light-therapy",
    name: "LED Light Therapy",
    category: "non-surgical",
    subcategory: "skin-rejuvenation-therapies",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Uses different light wavelengths to treat acne, reduce inflammation, and promote healing. • Non-invasive therapy for various skin conditions."
  },
  {
    id: "buttocks-enhancement",
    name: "Buttocks Enhancement (Non-Surgical BBL)",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "To add volume, improve shape, and lift the buttocks. • Filler Used: Hyaluronic acid-based • Benefits: No implants, no surgery, no fat graft needed."
  },
  {
    id: "hip-dips-correction",
    name: "Hip Dips Correction",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Fill in indentations on the sides of the hips for a more contoured silhouette. • Filler Used: Body dermal fillers designed for deep-tissue volumization • Results: Smooth, curvier hip lines."
  },
  {
    id: "breast-enhancement",
    name: "Breast Enhancement (Minor Volume Correction)",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Subtle volume enhancement or correction of asymmetry. • Filler Used: Specially formulated body fillers that are safe for soft tissue • Note: Best for mild enhancement, not a replacement for implants."
  },
  {
    id: "calf-augmentation",
    name: "Calf Augmentation",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Add definition and symmetry to the lower legs. • Ideal For: Individuals with underdeveloped calf muscles or asymmetry • Results: Natural-looking fullness and better leg proportions."
  },
  {
    id: "hand-rejuvenation",
    name: "Hand Rejuvenation",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Restore volume to aging hands where bones, veins, and tendons are prominent. • Filler Used: Hyaluronic acid or Radiesse® (calcium hydroxylapatite) • Benefits: Youthful, plump, and smooth hands."
  },
  {
    id: "knee-and-elbow-volume-restoration",
    name: "Knee and Elbow Volume Restoration",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Smooth wrinkled or hollow-looking skin over joints. • Filler Used: Hyaluronic acid-based or collagen-stimulating fillers • Result: Firmer and more youthful-looking skin around joints."
  },
  {
    id: "injection-lipolysis",
    name: "Injection Lipolysis (Fat Dissolving Injections)",
    category: "non-surgical",
    subcategory: "body-fillers",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    description: "Injections that break down fat in small, localized areas like double chin, arms, or inner thighs. • Non-surgical alternative to liposuction for small areas."
  }
];