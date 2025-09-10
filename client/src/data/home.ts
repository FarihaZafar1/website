export interface Doctor {
  id: string;
  name: string;
  title: string;
  image: string;
  slug: string;
}

export interface Clinic {
  id: string;
  name: string;
  fullName: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  mapLink: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  content: string;
  rating: number;
}

export interface PressLogo {
  name: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  slug: string;
}

export const doctors: Doctor[] = [
  {
    id: "dr-timm-wolter",
    name: "Dr. Timm Wolter",
    title: "Consultant Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    slug: "dr-timm-wolter"
  },
  {
    id: "dr-jaffer-khan",
    name: "Dr. Jaffer Khan",
    title: "Specialist Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    slug: "dr-jaffer-khan"
  },
  {
    id: "dr-saima-anwar",
    name: "Dr. Saima Anwar",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1594824609263-cfd117f7b28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    slug: "dr-saima-anwar"
  }
];

export const clinics: Clinic[] = [
  {
    id: "palm",
    name: "The Palm Branch",
    fullName: "Nakheel Mall",
    address: "The Palm Jumeirah, Dubai",
    phone: "+971 4 526 3900",
    whatsapp: "+971 58 585 7688",
    email: "info@thenovaclinic.com",
    mapLink: "https://maps.app.goo.gl/rqRLLBp6k9oz8W9m9",
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    id: "al-wasl",
    name: "Al Wasl Branch",
    fullName: "Utamah Villa 1047",
    address: "Al Wasl Road, Al Manara, Jumeirah, Dubai",
    phone: "+971 4 384 5666",
    whatsapp: "+971 58 585 7688",
    email: "info@thenovaclinic.com",
    mapLink: "https://maps.app.goo.gl/tduiLfCAJD5eJ6Wd9",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    id: "mina-al-salam",
    name: "Mina Al Salam Branch",
    fullName: "Jumeirah Mina Al Salam",
    address: "Jumeira St, Umm Suqeim 3, Dubai",
    phone: "+971 4 552 7890",
    whatsapp: "+971 58 585 7688",
    email: "info@thenovaclinic.com",
    mapLink: "https://maps.app.goo.gl/LUP1kZD7FRq6VW9z6",
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Kashan baba",
    content: "I recently had my brows shaped by Lana Tarek, a well known brow aesthetician. I am so impressed by her work. She is very meticulous in what she does, she will analyse your face and create a shape which will suit you best. My mother also does microblading there and the results are amazing. She creates really natural, beautiful brows. I highly recommend her!",
    rating: 5
  },
  {
    id: 2,
    name: "Fatma Hassan",
    content: "I've been coming to MEDX Clinic Al Wasl Branch for laser hair removal and really happy with the results I'm getting. Shoutout to Dr. Saima, she's so sweet, very detailed and professional when it comes to explaining the procedures and whats best for me, and a shoutout to her nurse Rachel too.",
    rating: 5
  },
  {
    id: 2,
    name: "Lisa Hamilton",
    content: "It is always lovely to visit MEDX clinic on Al Wasl rd. the staff are all super nice and helpful. Jessica did my facial today. She is very professional and walked me through what would happen and how long it would last. Over all a great experience and I would definitely recommend Jessica and MEDX Clinic.",
    rating: 5
  },
  {
    id: 3,
    name: "Diana Gorbacheva",
    content: "It was my first time at MEDX clinic and I was pleasantly impressed. A very beautiful, spacious and clean place with excellent service and professional specialists. I came for a procedure with cosmetologist Natalya and she selected a treatment for me based on my skin type and according to my recommendations.",
    rating: 5
  },
  {
    id: 4,
    name: "Dunia Hasbini",
    content: "I did an enzyme facial last week at NOVA clinic, It was amazing, Christine was amazing and very gentle and the atmosphere of the room is very relaxing. Everyone told me im glowing which is why im going to do the facial again very soon! I highly recommend this facial and clinic.",
    rating: 5
  }
];

export const pressLogos: PressLogo[] = [
  { name: "Harper's Bazaar", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "Vogue", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "Cosmopolitan", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "Emirates Woman", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "What's On", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "The National", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "Huda Beauty", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" },
  { name: "Mille World", image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100" }
];

export const membershipTiers = [
  {
    id: "silver",
    name: "Silver Membership",
    description: "Basic discounts, access to select services.",
    features: ["Basic discounts", "Access to select services"]
  },
  {
    id: "gold",
    name: "Gold Membership",
    description: "Enhanced benefits and priority booking.",
    features: ["Enhanced discounts", "Priority booking", "Exclusive events"]
  },
  {
    id: "platinum",
    name: "Platinum Membership",
    description: "Premium benefits and exclusive access.",
    features: ["Premium discounts", "VIP treatment", "Exclusive consultations", "Personal concierge"]
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Face Contouring Treatments in Dubai",
    excerpt: "Discover the latest face contouring techniques and treatments available at MEDX Clinic Dubai.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "AUGUST 27, 2025",
    slug: "face-contouring-treatments-dubai"
  },
  {
    id: 2,
    title: "The Real Summer Body Guide for Dubai People Who Know What Works",
    excerpt: "Your complete guide to achieving your summer body goals with proven treatments and techniques.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    date: "JULY 2, 2025",
    slug: "summer-body-guide-dubai"
  }
];