import { useRef } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Hero from "../components/Hero";
import InstagramFeed from "../components/InstagramFeed";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { founders, teamMembers } from "../data/about";
import teamHeroImage from "../images.jpeg";

const TeamPage = () => {
  // Create stable refs for animations
  const sectionRef1 = useRef(null);
  const sectionRef2 = useRef(null);
  const sectionRef3 = useRef(null);
  const sectionRef4 = useRef(null);
  const sectionRef5 = useRef(null);
  const sectionRef6 = useRef(null);
  const sectionRef7 = useRef(null);
  const sectionRef8 = useRef(null);
  
  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Show all team members without filtering
  const allTeamMembers = teamMembers;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <Hero
        title="Meet Our Expert Team"
        subtitle="Our team of certified aesthetic doctors, plastic surgeons, dermatologists, and skin specialists work together to deliver exceptional care. With years of experience and international training, we ensure safe and beautiful results for every client."
        imageUrl={teamHeroImage}
        imageAlt="MEDX Clinic Team - Professional medical team"
      />

      {/* Team Gallery Showcase */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={sectionRef1}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider">
              THE ARTISTS OF AESTHETICS
            </div>
            <h2 className="text-4xl font-bold text-primary mb-6">
              Learn More About Our Artists of Aesthetics
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-12">
              At MEDX Clinic, we share a passion for boosting our patients' confidence and helping them feel great through our ground-breaking aesthetic and wellbeing treatments. Innovation, technology and leading industry expertise are incredibly important to us, but empathy, compassion and care count too – values that you'll find in all our team members.
            </p>
          </motion.div>

          {/* Our Philosophy and Approach */}
          <motion.div
            ref={sectionRef2}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">
                Our Philosophy: Art Meets Science
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We believe that aesthetic medicine is both an art and a science. Our team combines years of medical training with an artistic eye to create natural-looking results that enhance your unique beauty. Each treatment is carefully planned and executed with precision, ensuring safety and satisfaction.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our approach is holistic – we don't just focus on individual treatments, but consider your overall aesthetic goals and how they align with your lifestyle and expectations. This comprehensive perspective allows us to deliver results that not only look beautiful but also feel authentic to who you are.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Medical team consultation"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </motion.div>

          {/* Expertise Areas */}
          <motion.div
            ref={sectionRef3}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="mb-16"
          >
            <h3 className="text-3xl font-bold text-primary mb-8 text-center">
              Areas of Expertise
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="text-primary mb-4">
                  <i className="fas fa-scalpel-path text-3xl"></i>
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">
                  Surgical Procedures
                </h4>
                <p className="text-muted-foreground">
                  Our plastic surgeons specialize in facial procedures, breast enhancement, body contouring, and reconstructive surgery with precision and artistry.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="text-primary mb-4">
                  <i className="fas fa-syringe text-3xl"></i>
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">
                  Non-Surgical Treatments
                </h4>
                <p className="text-muted-foreground">
                  From injectables to advanced skin treatments, our team offers minimally invasive solutions for facial rejuvenation and skin enhancement.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="text-primary mb-4">
                  <i className="fas fa-spa text-3xl"></i>
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">
                  Wellness & Recovery
                </h4>
                <p className="text-muted-foreground">
                  Our holistic approach includes wellness treatments and comprehensive aftercare to ensure optimal healing and long-lasting results.
                </p>
              </div>
            </div>
          </motion.div>

          {/* What Sets Us Apart */}
          <motion.div
            ref={sectionRef4}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="order-2 lg:order-1 relative">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Advanced medical equipment"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-3xl font-bold text-primary mb-6">
                What Sets Our Team Apart
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full p-2 mr-4 mt-1">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">International Training</h4>
                    <p className="text-muted-foreground">Our doctors have trained at prestigious institutions worldwide, bringing global best practices to Dubai.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full p-2 mr-4 mt-1">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Cutting-Edge Technology</h4>
                    <p className="text-muted-foreground">We invest in the latest medical equipment and techniques to ensure the safest and most effective treatments.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full p-2 mr-4 mt-1">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Personalized Care</h4>
                    <p className="text-muted-foreground">Every treatment plan is customized to your unique needs, goals, and anatomy for optimal results.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full p-2 mr-4 mt-1">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Continuous Education</h4>
                    <p className="text-muted-foreground">Our team regularly attends international conferences and training to stay at the forefront of aesthetic medicine.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Patient-Centered Approach */}
          <motion.div
            ref={sectionRef5}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="bg-primary rounded-2xl p-12 text-center"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Your Journey, Our Commitment
            </h3>
            <p className="text-lg text-white/90 max-w-4xl mx-auto mb-8">
              From your initial consultation to post-treatment care, our team is dedicated to making your aesthetic journey comfortable, safe, and rewarding. We take the time to understand your goals, explain every step of the process, and provide ongoing support throughout your transformation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-comments text-white text-2xl"></i>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Consultation</h4>
                <p className="text-white/80">Comprehensive assessment and personalized treatment planning</p>
              </div>
              <div>
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-hands-helping text-white text-2xl"></i>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Treatment</h4>
                <p className="text-white/80">Expert care using advanced techniques and technology</p>
              </div>
              <div>
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-heart text-white text-2xl"></i>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Aftercare</h4>
                <p className="text-white/80">Ongoing support and follow-up for optimal results</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={sectionRef6}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-16"
          >
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider">
              LEADERSHIP
            </div>
            <h2 className="text-4xl font-bold text-primary mb-6">
              Meet Our Founders
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-8">
              The visionary leaders who established MEDX Clinic with a commitment to excellence in aesthetic medicine and patient care. Our founders bring decades of combined experience in medical practice, business leadership, and aesthetic innovation, creating a foundation of trust and excellence that defines our clinic.
            </p>
          </motion.div>

          {/* Founders Achievements */}
          <motion.div
            ref={sectionRef7}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-trophy text-primary text-3xl"></i>
              </div>
              <h4 className="text-xl font-bold text-primary mb-2">50+ Years</h4>
              <p className="text-muted-foreground">Combined medical and business experience</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-primary text-3xl"></i>
              </div>
              <h4 className="text-xl font-bold text-primary mb-2">10,000+</h4>
              <p className="text-muted-foreground">Satisfied patients served</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-award text-primary text-3xl"></i>
              </div>
              <h4 className="text-xl font-bold text-primary mb-2">International</h4>
              <p className="text-muted-foreground">Recognition and certifications</p>
            </div>
          </motion.div>

          {founders.map((founder, index) => (
            <motion.div
              key={founder.id}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h3 className="text-3xl font-bold text-primary mb-2" data-testid={`heading-founder-name-${founder.id}`}>
                  {founder.name}
                </h3>
                <h4 className="text-xl text-primary mb-6" data-testid={`text-founder-title-${founder.id}`}>
                  {founder.title}
                </h4>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6" data-testid={`text-founder-description-${founder.id}`}>
                  {founder.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {index === 0 ? "Plastic Surgery" : "Aesthetic Medicine"}
                  </span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {index === 0 ? "20+ Years Experience" : "30+ Years Leadership"}
                  </span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    International Training
                  </span>
                </div>
              </div>
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={founder.backgroundImage}
                    alt={`${founder.name} background`}
                    className="w-full h-96 object-cover"
                    data-testid={`img-founder-bg-${founder.id}`}
                  />
                  <div className="absolute bottom-0 right-0 w-64 h-80 transform translate-x-8 translate-y-8">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover rounded-lg shadow-2xl"
                      data-testid={`img-founder-${founder.id}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={sectionRef8}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <div className="text-sm font-semibold text-white mb-4 tracking-wider" data-testid="label-team">
              OUR TEAM
            </div>
            <h2 className="text-4xl font-bold text-white mb-6" data-testid="heading-team">
              A Professional Team Of Experienced Plastic Surgeons & Therapists
            </h2>
            <p className="text-lg text-white max-w-4xl mx-auto">
              Our dedicated professionals bring years of experience and specialized training to ensure you receive the highest quality care and achieve your aesthetic goals.
            </p>
          </motion.div>

          {/* Team Pictures Grid - Professional Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
            {allTeamMembers.map((member) => (
              <motion.div
                key={member.id}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeInUpVariants}
                className="group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Professional Team Photo */}
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`img-team-member-${member.id}`}
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* Team Member Info */}
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-primary mb-2" data-testid={`text-member-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-4" data-testid={`text-member-title-${member.id}`}>
                      {member.title}
                    </p>
                    
                    {/* Professional Description */}
                    {member.description && (
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {member.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Book Appointment Section */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center"
          >
            <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-muted-foreground mb-6">
                Book a consultation with our expert team and discover how we can help you achieve your aesthetic goals.
              </p>
              <Button 
                size="lg" 
                className="px-8 py-3 bg-primary text-white hover:bg-primary/90"
                onClick={() => window.open('https://wa.me/+971-557115393?text=Hi!%20I%27d%20like%20to%20book%20a%20consultation%20with%20your%20team.', '_blank')}
                data-testid="button-book-consultation"
              >
                Book a Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <InstagramFeed />
    </div>
  );
};

export default TeamPage;