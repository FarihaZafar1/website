import { useRef } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import { Button } from "@/components/ui/button";
import { aestheticTreatments } from "../data/aesthetics";

const AestheticsPage = () => {
  // Get specific treatments for display
  const surgicalTreatments = [
    aestheticTreatments.find(t => t.id === "rhinoplasty"),
    aestheticTreatments.find(t => t.id === "breast-augmentation")
  ].filter((treatment): treatment is NonNullable<typeof treatment> => treatment !== undefined);
  
  const nonSurgicalTreatments = [
    aestheticTreatments.find(t => t.id === "botox"),
    aestheticTreatments.find(t => t.id === "dermal-fillers")
  ].filter((treatment): treatment is NonNullable<typeof treatment> => treatment !== undefined);

  const handleTreatmentClick = (treatmentId: string, category: string) => {
    if (category === "surgical") {
      window.location.href = '/surgical';
    } else {
      window.location.href = '/non-surgical';
    }
  };

  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFEbeUT4xEBvhrKoOb-STT6V_nvRkEGN_qlQ&s"
            alt="Modern aesthetic treatment room with advanced equipment"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30"></div>
        </div>
        <motion.div
          ref={useRef(null)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeInUpVariants}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center h-full"
        >
          <nav className="text-sm text-white mb-4 opacity-90" data-testid="breadcrumb">
            <a href="/" className="hover:text-white">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-white">Services</span>
          </nav>
          <h1 className="text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
            Aesthetic Excellence Starts Here
          </h1>
          <p className="text-xl text-primary mb-8 leading-relaxed max-w-4xl mx-auto">
            Transform your skin with cutting-edge aesthetic care. Discover our comprehensive range of surgical and non-surgical treatments designed to enhance your natural beauty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-3 bg-primary text-white hover:bg-primary/90"
              onClick={() => window.open('https://wa.me/971585857688?text=Hi!%20I%27d%20like%20to%20book%20a%20consultation.', '_blank')}
            >
             Book a Consultation
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Treatment Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">
              Our Treatment Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our specialized treatments designed to address your unique aesthetic goals with the latest technology and expert care.
            </p>
          </motion.div>

          {/* Surgical Treatments */}
          {surgicalTreatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid={`label-surgical-${treatment.id}`}>
                  SURGICAL TREATMENT
                </div>
                <h3 className="text-4xl font-bold text-primary mb-6" data-testid={`heading-surgical-${treatment.id}`}>
                  {treatment.name}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid={`text-surgical-description-${treatment.id}`}>
                  {treatment.description}
                </p>
                <div className="flex gap-4">
                  <Button 
                    className="bg-primary text-white hover:bg-primary/90" 
                    onClick={() => handleTreatmentClick(treatment.id, treatment.category)}
                    data-testid={`button-learn-more-${treatment.id}`}
                  >
                    Learn More
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => window.location.href = '/contact'}
                    data-testid={`button-book-consultation-${treatment.id}`}
                  >
                    Book Consultation
                  </Button>
                </div>
              </div>
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative overflow-hidden rounded-lg shadow-2xl group">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                    data-testid={`img-surgical-${treatment.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Non-Surgical Treatments */}
          {nonSurgicalTreatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${(index + surgicalTreatments.length) % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={(index + surgicalTreatments.length) % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid={`label-nonsurgical-${treatment.id}`}>
                  NON-SURGICAL TREATMENT
                </div>
                <h3 className="text-4xl font-bold text-primary mb-6" data-testid={`heading-nonsurgical-${treatment.id}`}>
                  {treatment.name}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid={`text-nonsurgical-description-${treatment.id}`}>
                  {treatment.description}
                </p>
                <div className="flex gap-4">
                  <Button 
                    className="bg-primary text-white hover:bg-primary/90" 
                    onClick={() => handleTreatmentClick(treatment.id, treatment.category)}
                    data-testid={`button-learn-more-${treatment.id}`}
                  >
                    Learn More
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => window.location.href = '/contact'}
                    data-testid={`button-book-consultation-${treatment.id}`}
                  >
                    Book Consultation
                  </Button>
                </div>
              </div>
              <div className={`relative ${(index + surgicalTreatments.length) % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative overflow-hidden rounded-lg shadow-2xl group">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                    data-testid={`img-nonsurgical-${treatment.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Call to Action Section */}
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center bg-primary/5 rounded-2xl p-12 mt-20"
          >
            <h3 className="text-3xl font-bold text-primary mb-6">
              Ready to Begin Your Transformation?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our expert team to discuss your aesthetic goals and create a personalized treatment plan tailored just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-3 bg-primary text-white hover:bg-primary/90"
                onClick={() => window.location.href = '/contact'}
                data-testid="button-book-appointment"
              >
                Book an Appointment
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-3"
                onClick={() => window.location.href = '/surgical'}
                data-testid="button-view-surgical"
              >
                View Surgical Procedures
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-3"
                onClick={() => window.location.href = '/non-surgical'}
                data-testid="button-view-nonsurgical"
              >
                View Non-Surgical Procedures
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20aesthetic%20treatments."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default AestheticsPage;