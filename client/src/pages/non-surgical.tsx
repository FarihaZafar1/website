import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Hero from "../components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { aestheticTreatments, aestheticCategories } from "../data/aesthetics";
import nonSurgicalHeroImage from "../assets/download.jpeg";

const NonSurgicalPage = () => {
  const [activeSubCategory, setActiveSubCategory] = useState("all-services");
  
  // Create stable refs for animations
  const sectionRef = useRef(null);

  // Filter treatments for non-surgical category
  const nonSurgicalTreatments = aestheticTreatments.filter(treatment => 
    treatment.category === "non-surgical"
  );

  // Filter by subcategory
  const filteredTreatments = activeSubCategory === "all-services" 
    ? nonSurgicalTreatments
    : nonSurgicalTreatments.filter(treatment => treatment.subcategory === activeSubCategory);

  // Get non-surgical subcategories
  const nonSurgicalCategory = aestheticCategories.find(cat => cat.id === "non-surgical");
  const subcategories = nonSurgicalCategory?.subcategories || [];

  const handleTreatmentClick = (treatmentId: string) => {
    console.log(`Clicked treatment: ${treatmentId}`);
  };

  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <Hero 
        title="Non-Surgical Procedures"
        subtitle="Achieve remarkable results without surgery. Our advanced non-surgical treatments offer minimal downtime while delivering effective rejuvenation and enhancement for a naturally refreshed appearance."
        imageUrl={nonSurgicalHeroImage}
        imageAlt="Non-surgical procedures at MEDX Clinic"
      />

      {/* Breadcrumb */}
      <section className="py-8 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="/" className="hover:text-primary">Home</a>
            <span className="mx-2">/</span>
            <a href="/aesthetics" className="hover:text-primary">Services</a>
            <span className="mx-2">/</span>
            <span className="text-primary">Non-Surgical Procedures</span>
          </nav>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={sectionRef}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">
              {activeSubCategory === "all-services" 
                ? "All Non-Surgical Procedures" 
                : subcategories.find(sub => sub.id === activeSubCategory)?.name
              }
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our extensive collection of non-invasive treatments designed to rejuvenate, enhance, and restore your natural beauty with minimal downtime.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSubCategory === "all-services"
                    ? "bg-primary text-white shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                onClick={() => setActiveSubCategory("all-services")}
                data-testid="button-subcategory-all"
              >
                All Non-Surgical Procedures
              </button>
              {subcategories.filter(sub => sub.id !== "all-services").map((subCategory) => (
                <button
                  key={subCategory.id}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeSubCategory === subCategory.id
                      ? "bg-primary text-white shadow-sm"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                  onClick={() => setActiveSubCategory(subCategory.id)}
                  data-testid={`button-subcategory-${subCategory.id}`}
                >
                  {subCategory.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreatments.map((treatment, index) => (
              <motion.div
                key={treatment.id}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                  initial: { opacity: 0, y: 50 },
                  animate: { 
                    opacity: 1, 
                    y: 0, 
                    transition: { 
                      duration: 0.6, 
                      ease: "easeOut",
                      delay: index * 0.1
                    } 
                  },
                }}
              >
                <Card 
                  className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                  onClick={() => handleTreatmentClick(treatment.id)}
                  data-testid={`card-treatment-${treatment.id}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={treatment.image}
                      alt={treatment.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`img-treatment-${treatment.id}`}
                    />
                    {treatment.featured && (
                      <Badge className="absolute top-3 right-3 bg-primary text-white text-xs" data-testid={`badge-treatment-featured-${treatment.id}`}>
                        Popular
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-primary mb-3 line-clamp-2" data-testid={`text-treatment-name-${treatment.id}`}>
                      {treatment.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-6 mb-4" data-testid={`text-treatment-description-${treatment.id}`}>
                      {treatment.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {filteredTreatments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg" data-testid="text-no-treatments">
                No treatments found in this category.
              </p>
            </div>
          )}
          
          {/* Book Appointment Button */}
          <motion.div
            ref={sectionRef}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUpVariants}
            className="text-center mt-16"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">
              Ready to Begin Your Transformation?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our expert team to discuss your aesthetic goals and create a personalized treatment plan.
            </p>
            <Button 
              size="lg" 
              className="px-8 py-3 bg-primary text-white hover:bg-primary/90"
              onClick={() => window.location.href = '/contact'}
              data-testid="button-book-appointment"
            >
              Book an Appointment
            </Button>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20non-surgical%20procedures."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default NonSurgicalPage;
