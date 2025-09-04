export interface TeamMember {
  id: string;
  name: string;
  title: string;
  image: string;
  category: 'doctor' | 'therapist';
  description?: string;
}

export interface Founder {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  backgroundImage: string;
}

export const founders: Founder[] = [
  {
    id: "dr-jaffer-khan",
    name: "Dr. Jaffer Khan",
    title: "Co-founder & Specialist Plastic Surgeon",
    description: "Dr. Jaffer Khan is a Co-Founder of The Nova Clinic, a premier aesthetic clinic in Dubai. Bringing over 20 years of expertise in plastic surgery. With unmatched knowledge and a commitment to excellence, Dr. Khan has played a pivotal role in guiding the clinic's growth and success over the past decade. His extensive experience in the field allows him to provide exceptional care and innovative treatments, ensuring every patient receives the highest standard of service.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600",
    backgroundImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    id: "ata-shobeiry",
    name: "Ata Shobeiry",
    title: "Co-founder",
    description: "Ata Shobeiry is a Co-Founder of Nova Clinic, bringing over 30 years of leadership and business expertise. With a clear vision and a passion for innovation, Ata has played a pivotal role in shaping the clinic's strategic direction and operational success. His strong partnership with Dr. Jaffer Khan has guided Nova Clinic's evolution into a leading name in aesthetics. By combining insight, experience, and dedication, Ata ensures the clinic continues to deliver the highest standard of service.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600",
    backgroundImage: "https://images.unsplash.com/photo-1554774853-b415df9eeb92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  }
];

export const teamMembers: TeamMember[] = [
  // Doctors
  {
    id: "dr-jaffer-khan",
    name: "Dr. Jaffer Khan",
    title: "Specialist Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-timm-wolter",
    name: "Dr. Timm Wolter",
    title: "Consultant Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-saima-anwar",
    name: "Dr. Saima Anwar",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1594824609263-cfd117f7b28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-maria-chamurlieva",
    name: "Dr. Maria Chamurlieva",
    title: "DHA Dermatology Specialist",
    image: "https://images.unsplash.com/photo-1559757141-d8fb0b846977?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-raqiba",
    name: "Dr. Raqiba",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-tara-hedayati",
    name: "Dr. Tara Hedayati",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-melissa-mckay",
    name: "Dr. Melissa McKay",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1559757141-69dfb8bb77b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-ruhi-cakir",
    name: "Dr. Ruhi Cakir",
    title: "General Practitioner",
    image: "https://images.unsplash.com/photo-1559757141-bc34ffed5b5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-deepak-bhatia",
    name: "Dr. Deepak Bhatia",
    title: "Specialist Orthopedic Surgeon",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "zeina-soudeidan",
    name: "Zeina Soudeidan",
    title: "Dietician",
    image: "https://images.unsplash.com/photo-1559757143-96a9a4c0e6d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "dr-stefan-penny",
    name: "Dr. Stefan Penny",
    title: "Chiropractor",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },
  {
    id: "julia-tarabay",
    name: "Julia Tarabay",
    title: "Physiotherapist",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor"
  },

  // Beauty Therapists
  {
    id: "jessica-lisnyj",
    name: "Jessica Lisnyj",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b3c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "onuma-saput",
    name: "Onuma Saput",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1554727242-741c14fa561c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "jodie",
    name: "Jodie",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "christine",
    name: "Christine",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b3c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "ana-maria-moraru",
    name: "Ana-Maria Moraru",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1491349174775-aaafddd81942?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "nataliia-kobzar",
    name: "Nataliia Kobzar",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "gaelle-antz",
    name: "Gaëlle Antz",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  },
  {
    id: "lana-tarek",
    name: "Lana Tarek",
    title: "Brow Specialist",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist"
  }
];