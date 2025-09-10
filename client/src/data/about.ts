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
    name: "Dr.Shahin Mohammad Shedigi",
    title: "Clinic Director  &  Senior Plastic Surgeon ",
    description: "Dr. Jaffer Khan is a Co-Founder of MEDX Clinic, a premier aesthetic clinic in Dubai. Bringing over 20 years of expertise in plastic surgery. With unmatched knowledge and a commitment to excellence, Dr. Khan has played a pivotal role in guiding the clinic's growth and success over the past decade. His extensive experience in the field allows him to provide exceptional care and innovative treatments, ensuring every patient receives the highest standard of service.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600",
    backgroundImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    id: "ata-shobeiry",
    name: "Dr.Ahmed Tavassoli Ashrafi",
    title: "Plastic Surgeon",
    description: "Ata Shobeiry is a Co-Founder of MEDX Clinic, bringing over 30 years of leadership and business expertise. With a clear vision and a passion for innovation, Ata has played a pivotal role in shaping the clinic's strategic direction and operational success. His strong partnership with Dr. Jaffer Khan has guided MEDX Clinic's evolution into a leading name in aesthetics. By combining insight, experience, and dedication, Ata ensures the clinic continues to deliver the highest standard of service.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600",
    backgroundImage: "https://images.unsplash.com/photo-1554774853-b415df9eeb92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: "dr-shahin-mohammad-shedigi",
    name: "Dr.Shahin Mohammad Shedigi",
    title: "Clinic Director & Senior Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "With over 20 years of expertise in plastic surgery, Dr. Shahin brings unmatched knowledge and commitment to excellence. He has played a pivotal role in guiding the clinic's growth and success."
  },
  {
    id: "dr-ahmed-tavassoli-ashrafi",
    name: "Dr.Ahmed Tavassoli Ashrafi",
    title: "Plastic Surgeon",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Specialized in advanced reconstructive and aesthetic plastic surgery techniques. Dr. Ahmed combines artistic vision with surgical precision to deliver exceptional results."
  },
  {
    id: "dr-ahmed-jawad",
    name: "Dr.Ahmed Jawad",
    title: "General Physician ( Aesthetic)",
    image: "https://images.unsplash.com/photo-1594824609263-cfd117f7b28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Expert in non-surgical aesthetic treatments and wellness medicine. Dr. Ahmed focuses on natural enhancement techniques and patient safety protocols."
  },
  {
    id: "dr-parniyan",
    name: "Dr.Parniyan",
    title: "General Physician ( Aesthetic )",
    image: "https://images.unsplash.com/photo-1559757141-d8fb0b846977?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Specializes in dermal fillers, anti-aging treatments, and skin rejuvenation procedures. Dr. Parniyan is known for her gentle approach and natural-looking results."
  },
  {
    id: "dr-amir-mohammad-sadra",
    name: "Dr.Amir Mohammad Sadra",
    title: "General Physician ( Aesthetic )",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Focuses on comprehensive aesthetic medicine and wellness treatments. Dr. Amir combines medical expertise with personalized patient care for optimal outcomes."
  },
  {
    id: "ms-nisha-shah",
    name: "Ms. Nisha Shah",
    title: "Registered Nurse",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Experienced registered nurse with specialized training in aesthetic procedures and patient care. Nisha ensures comfort and safety throughout all treatments."
  },
  {
    id: "ms-sarah",
    name: "Ms.Sarah",
    title: "Beauty Therapist",
    image: "https://images.unsplash.com/photo-1559757141-69dfb8bb77b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "therapist",
    description: "Certified beauty therapist specializing in advanced skincare treatments and facial rejuvenation. Sarah brings years of experience in aesthetic therapy."
  },
  {
    id: "ms-reha",
    name: "Ms.Reha",
    title: "Admin Incharge",
    image: "https://images.unsplash.com/photo-1559757141-bc34ffed5b5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Manages clinic operations and ensures seamless patient experience. Reha coordinates appointments and maintains the highest standards of service excellence."
  },
  {
    id: "mr-r-joan",
    name: "Mr.R.Joan",
    title: "Clinic Manager",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
    category: "doctor",
    description: "Oversees daily clinic operations and staff coordination. Joan ensures that every patient receives personalized attention and exceptional care throughout their journey."
  }
];