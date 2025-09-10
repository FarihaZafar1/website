import { useState, useRef } from "react"; // Added useRef
import { motion, useInView } from "framer-motion"; // Added motion and useInView
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { doctors, clinics, testimonials, pressLogos, membershipTiers, blogPosts } from "@/data/home";

const HomePage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>('expertise');

  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const handleContactClick = (clinic: typeof clinics[0]) => {
    const whatsappUrl = `https://wa.me/${clinic.whatsapp.replace(/\s+/g, '').replace('+', '')}?text=Hi! I'd like to know more about your services at MEDX Clinic. Can you share more details?`;
    window.open(whatsappUrl, '_blank');
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-20 overflow-hidden min-h-screen flex items-center justify-center h-full">
        {/* Animated Curved Abstract Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/30 to-primary/20"></div>
          <div className="absolute inset-0 animate-float opacity-80">
            <svg viewBox="0 0 1400 600" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(30, 100%, 90%)" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="hsla(30, 26%, 64%, 1.00)" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="hsla(30, 41%, 67%, 1.00)" stopOpacity="0.7" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/> 
                  </feMerge>
                </filter>
              </defs>
              {/* Extended curved paths for wider coverage */}
              <path 
                d="M-200,300 Q200,100 600,250 Q1000,400 1600,200 L1600,600 L-200,600 Z" 
                fill="url(#curveGradient)" 
                filter="url(#glow)"
              />
              <path 
                d="M-200,400 Q400,200 800,350 Q1200,500 1600,300 L1600,600 L-200,600 Z" 
                fill="url(#curveGradient)" 
                opacity="0.6"
                style={{animationDelay: '1s', animationDuration: '3s'}}
              />
              {/* Additional side curves for better coverage */}
              <path 
                d="M-200,250 Q100,150 400,200 Q700,250 1000,180 Q1300,120 1600,160 L1600,0 L-200,0 Z" 
                fill="url(#curveGradient)" 
                opacity="0.4"
                style={{animationDelay: '2s', animationDuration: '4s'}}
              />
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center h-full">
          <div className="text-center animate-fadeInUp">
            <h1 className="text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight" data-testid="heading-hero">
            Welcome to MEDX PLASTIC SURGERY CLINIC  — Where Beauty Meets Science
            </h1>
            <p className="text-xl text-primary mb-8 leading-relaxed max-w-4xl mx-auto">
             At Medx Plastic Surgery Clinic , we believe in enhancing your natural beauty through advanced aesthetic treatments and expert care. Our clinic combines state-of-the-art technology with personalized service to help you look and feel your best.


            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-3 animate-fadeInUp bg-white text-primary hover:bg-gray-100"
                data-testid="button-book-appointment"
                style={{animationDelay: '0.3s'}}
                onClick={() => window.open('https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20book%20an%20appointment.', '_blank')}
              >
               Book An Appointment
              </Button>
             
            </div>
          </div>
        </div>
      </section>

      {/* Press Logos Section - Animated */}
      <section className="py-12 bg-muted/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-primary mb-8" data-testid="heading-press">
            In the Press
          </h2>
          <div className="relative">
            <div className="flex animate-scroll gap-8 whitespace-nowrap">
              {/* First set of logos */}
              {pressLogos.map((logo, index) => (
                <div key={index} className="h-12 w-32 bg-primary rounded flex items-center justify-center flex-shrink-0" data-testid={`logo-press-${index}`}>
                  <span className="text-xs text-white font-medium">{logo.name}</span>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {pressLogos.map((logo, index) => (
                <div key={`duplicate-${index}`} className="h-12 w-32 bg-primary rounded flex items-center justify-center flex-shrink-0" data-testid={`logo-press-duplicate-${index}`}>
                  <span className="text-xs text-white font-medium">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section with animations */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
            >
              <div className="text-sm font-semibold text-white mb-4 tracking-wider" data-testid="label-story">
                OUR STORY
              </div>
              <h2 className="text-4xl font-bold text-white mb-6" data-testid="heading-story">
                Pioneering Excellence in Aesthetic Medicine
              </h2>
              <p className="text-lg text-white mb-8 leading-relaxed">
                Medx Plastic Surgery Clinic  is a premier aesthetic clinic committed to delivering safe, effective, and customized cosmetic treatments. Our team of experienced doctors, licensed therapists, and skincare specialists use internationally approved techniques and the latest innovations in aesthetic medicine.

              </p>
              <Button 
                className="hover:scale-105 transition-transform duration-300 bg-white text-primary hover:bg-gray-100" 
                onClick={() => window.open('/about', '_blank')}
                data-testid="button-learn-more"
              >
                About Us
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </motion.div>
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
                  alt="Doctors at MEDX aesthetic clinic in dubai"
                  className="rounded-lg shadow-xl hover:scale-110 transition-transform duration-700"
                  data-testid="img-clinic-doctors"
                />
                {/* Overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Floating decoration */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-secondary rounded-full animate-float opacity-60"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-float opacity-60" style={{animationDelay: '2s'}}></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Ethos Section with animations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="order-2 lg:order-1"
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
                  alt="Regenerative medicine treatment"
                  className="w-full h-96 object-cover rounded-lg shadow-xl hover:scale-105 transition-transform duration-500"
                  data-testid="img-regenerative-medicine"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600';
                  }}
                />
                {/* Overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
              </div>
              {/* Floating decoration */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary rounded-full animate-float opacity-60"></div>
            </motion.div>
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="order-1 lg:order-2"
            >
              <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-ethos">
                ETHOS
              </div>
              <h2 className="text-4xl font-bold text-primary mb-6" data-testid="heading-ethos">
                Revolutionizing Beauty with Regenerative Medicine
              </h2>
              <p className="text-lg text-white mb-8 leading-relaxed">
                At MEDX Clinic, we have expanded from aesthetics clinic into a full-service aesthetic and wellness clinic in Dubai. While aesthetics remain at our core, we now offer regenerative treatments such as stem cell therapy, exosome therapy, and IV therapy, promoting cellular renewal, longevity, and overall wellness.
              </p>
              <Button 
                className="hover:scale-105 transition-transform duration-300 bg-white text-primary hover:bg-gray-100" 
                onClick={() => window.open('/contact', '_blank')}
                data-testid="button-contact-ethos"
              >
                Contact Us
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
            >
              <div className="text-sm font-semibold text-white mb-4 tracking-wider uppercase" data-testid="label-team">
                OUR TEAM
              </div>
              <h2 className="text-4xl lg:text-5xl font-light text-white mb-8 leading-tight" data-testid="heading-team">
                Expertise, Precision, and<br />Unmatched Care
              </h2>
              <p className="text-lg text-white mb-8 leading-relaxed max-w-lg">
                Our team of board-certified aesthetic doctors and plastic surgeons in Dubai delivers advanced surgical and non-surgical aesthetic and wellness treatments. They use cutting-edge technology and apply their expertise to address each patient's specific goals. Every procedure is performed using FDA-cleared devices and follows international safety protocols. Our team ensures results that are both effective and safe.
              </p>
              
              <Button 
                variant="outline"
                className="px-8 py-3 text-sm font-medium border-2 border-white bg-white text-primary hover:bg-gray-100 transition-all duration-300 rounded-full"
                onClick={() => window.open('/about', '_blank')}
                data-testid="button-view-all-team"
              >
                View All Team
              </Button>
            </motion.div>

            {/* Right Column - Team Members Layout */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative h-[600px] w-full"
            >
              {/* Dr. Jaffer Khan - Top Center (Large) */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-center">
                <div className="relative">
                  <div className="w-56 h-56 rounded-full overflow-hidden border-6 border-white shadow-2xl mb-4 bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500"
                      alt="Dr. Jaffer Khan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-white text-xl mb-2">Dr. Jaffer Khan</h3>
                    <p className="text-base text-white">Specialist Plastic Surgeon</p>
                  </div>
                </div>
              </div>

              {/* Dr. Timm Wolter - Bottom Left */}
              <div className="absolute bottom-0 left-8 text-center">
                <div className="relative">
                  <div className="w-44 h-44 rounded-full overflow-hidden border-6 border-white shadow-2xl mb-4 bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
                      alt="Dr. Timm Wolter"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-white text-lg mb-2">Dr. Timm Wolter</h3>
                    <p className="text-base text-white">Consultant Plastic Surgeon</p>
                  </div>
                </div>
              </div>

              {/* Dr. Saima Anwar - Bottom Right */}
              <div className="absolute bottom-0 right-8 text-center">
                <div className="relative">
                  <div className="w-44 h-44 rounded-full overflow-hidden border-6 border-white shadow-2xl mb-4 bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1594824609263-cfd117f7b28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
                      alt="Dr. Saima Anwar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-white text-lg mb-2">Dr. Saima Anwar</h3>
                    <p className="text-base text-white">General Practitioner</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="space-y-8"
            >
              <div>
                <div className="text-sm font-semibold text-gray-500 mb-4 tracking-wider uppercase">
                  WHY CHOOSE
                </div>
                <h2 className="text-4xl font-light text-primary mb-8">
                  MEDX Clinic?
                </h2>
              </div>

              {/* Expandable Sections */}
              <div className="space-y-4">
                {/* Unparalleled Expertise */}
                <div className="border-b border-gray-200">
                  <button
                    onClick={() => toggleSection('expertise')}
                    className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors"
                  >
                    <span className="text-lg font-medium text-primary">
                      Unparalleled Expertise
                    </span>
                    <svg
                      className={`w-5 h-5 transform transition-transform duration-200 ${
                        expandedSection === 'expertise' ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedSection === 'expertise' && (
                    <div className="pb-4 animate-slideDown">
                      <p className="text-gray-600 leading-relaxed">
                        MEDX Clinic in Dubai is home to leading aesthetic surgeons, dermatologists, and regenerative medicine experts, all trained under internationally recognized programs. Our team blends innovative treatments with a deep understanding of facial harmony and body aesthetics to achieve outstanding, natural-looking results. Each procedure is followed by a 3-phase care protocol, we offer pre-treatment diagnostics and post-treatment follow-ups, including healing progress tracking.
                      </p>
                    </div>
                  )}
                </div>

                {/* State-of-the-Art Technology */}
                <div className="border-b border-gray-200">
                  <button
                    onClick={() => toggleSection('technology')}
                    className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors"
                  >
                    <span className="text-lg font-medium text-primary">
                      State-of-the-Art Technology
                    </span>
                    <svg
                      className={`w-5 h-5 transform transition-transform duration-200 ${
                        expandedSection === 'technology' ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedSection === 'technology' && (
                    <div className="pb-4 animate-slideDown">
                      <p className="text-gray-600 leading-relaxed">
                        As a leading aesthetic and wellness clinic, we utilize the latest advancements in aesthetic medicine, from FDA-approved injectables to revolutionary non-invasive treatments. Our state-of-the-art equipment ensures precision, safety, and optimal results for every procedure.
                      </p>
                    </div>
                  )}
                </div>

                {/* Where Aesthetics Meets Holistic Wellness */}
                <div className="border-b border-gray-200">
                  <button
                    onClick={() => toggleSection('wellness')}
                    className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors"
                  >
                    <span className="text-lg font-medium text-primary">
                      Where Aesthetics Meets Holistic Wellness
                    </span>
                    <svg
                      className={`w-5 h-5 transform transition-transform duration-200 ${
                        expandedSection === 'wellness' ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedSection === 'wellness' && (
                    <div className="pb-4 animate-slideDown">
                      <p className="text-gray-600 leading-relaxed">
                        At MEDX Clinic, we redefine beauty and well-being with state-of-the-art treatments designed for long lasting results. Our clinic takes a holistic approach, combining aesthetic excellence with overall wellness to help you look and feel your absolute best.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Team Photo */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                  alt="MEDX Clinic Team"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MEDX Club Section */}
      
         

      {/* Clinic Locations Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-6" data-testid="heading-locations">
              Our Clinic Locations
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clinics.map((clinic) => (
              <motion.div
                key={clinic.id}
                ref={useRef(null)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeInUpVariants}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`card-clinic-${clinic.id}`}>
                  <div className="h-48">
                    <img
                      src={clinic.image}
                      alt={clinic.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-clinic-${clinic.id}`}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-clinic-name-${clinic.id}`}>
                      {clinic.name}
                    </h3>
                    <h4 className="text-lg font-medium text-muted-foreground mb-2" data-testid={`text-clinic-fullname-${clinic.id}`}>
                      {clinic.fullName}
                    </h4>
                    <p className="text-muted-foreground mb-4" data-testid={`text-clinic-address-${clinic.id}`}>
                      {clinic.address}
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <i className="fas fa-phone mr-2 text-primary"></i>
                        <span data-testid={`text-clinic-phone-${clinic.id}`}>{clinic.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="fab fa-whatsapp mr-2 text-primary"></i>
                        <span data-testid={`text-clinic-whatsapp-${clinic.id}`}>{clinic.whatsapp}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="fas fa-envelope mr-2 text-primary"></i>
                        <span data-testid={`text-clinic-email-${clinic.id}`}>{clinic.email}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleContactClick(clinic)}
                        data-testid={`button-contact-${clinic.id}`}
                      >
                        Contact
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(clinic.mapLink, '_blank')}
                        data-testid={`button-directions-${clinic.id}`}
                      >
                        Get Direction
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
              </div>
            </div>
            
            {/* Title */}
            <h2 className="text-4xl font-bold text-primary mb-12" data-testid="heading-testimonials">
              Trusted Voices, Proven Service
            </h2>
            
            {/* Testimonial Content */}
            <div className="relative">
              {/* Navigation Arrows */}
              <button 
                className="absolute left-0 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
                onClick={() => setActiveTestimonial(activeTestimonial > 0 ? activeTestimonial - 1 : testimonials.length - 1)}
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                className="absolute right-0 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
                onClick={() => setActiveTestimonial(activeTestimonial < testimonials.length - 1 ? activeTestimonial + 1 : 0)}
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              {/* Testimonial Text */}
              <div className="px-16">
                <blockquote className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto" data-testid={`text-testimonial-${activeTestimonial}`}>
                  {testimonials[activeTestimonial].content}
                </blockquote>
                
                {/* Star Rating */}
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 mx-1" fill="currentColor" viewBox="0 0 20 20" data-testid={`star-${i}`}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                {/* Author Name */}
                <cite className="text-primary font-semibold text-lg" data-testid={`text-testimonial-author-${activeTestimonial}`}>
                  {testimonials[activeTestimonial].name}
                </cite>
              </div>
            </div>
            
            {/* Dot Navigation */}
            <div className="flex justify-center mt-12 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial ? 'bg-yellow-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                  data-testid={`button-testimonial-${index}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Blog Section */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-16"
          >
            <p className="text-sm font-medium text-orange-600 tracking-wider uppercase mb-4">OUR BLOG</p>
            <h2 className="text-4xl font-bold text-primary mb-6">
              Latest News & Updates
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {blogPosts.slice(0, 2).map((post) => (
              <motion.div
                key={post.id}
                ref={useRef(null)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeInUpVariants}
                className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => window.location.href = `/blog/${post.id}`}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-orange-900 bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300"></div>
                </div>
                
                <div className="mt-6">
                  <p className="text-sm text-orange-600 font-medium mb-2">
                    📅 {post.date}
                  </p>
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-primary-dark transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center"
          >
            <Button 
              onClick={() => window.location.href = '/blog'}
              className="bg-primary hover:bg-brown-hover text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View All News
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-primary mb-4">
              @thenovaclinic.ae
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow us on Instagram to stay up to date and see the latest treatments.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {/* Instagram Video 1 */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => window.open('https://www.instagram.com/thenovaclinic.ae/', '_blank')}
            >
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Instagram post 1"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>

            {/* Instagram Video 2 */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => window.open('https://www.instagram.com/thenovaclinic.ae/', '_blank')}
            >
              <img 
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Instagram post 2"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>

            {/* Instagram Video 3 */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => window.open('https://www.instagram.com/thenovaclinic.ae/', '_blank')}
            >
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Instagram post 3"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>

            {/* Instagram Video 4 */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => window.open('https://www.instagram.com/thenovaclinic.ae/', '_blank')}
            >
              <img 
                src="https://images.unsplash.com/photo-1594824609263-cfd117f7b28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Instagram post 4"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>

            {/* Instagram Video 5 */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => window.open('https://www.instagram.com/thenovaclinic.ae/', '_blank')}
            >
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Instagram post 5"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default HomePage;
