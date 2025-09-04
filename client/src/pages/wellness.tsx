import { useState } from "react";
import Header from "../components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { wellnessTreatments, wellnessCategories } from "../data/wellness";

const WellnessPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTreatments = activeCategory === "all" 
    ? wellnessTreatments 
    : wellnessTreatments.filter(treatment => treatment.category === activeCategory);

  const featuredTreatments = wellnessTreatments.filter(treatment => treatment.featured);

  const handleTreatmentClick = (treatmentId: string) => {
    // TODO: Navigate to treatment detail page or show more info
    console.log(`Clicked wellness treatment: ${treatmentId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-foreground">Wellness Treatments</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-page-title">
            Wellness Treatments
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl">
            Restore balance and vitality with wellness treatments that nourish the body from within. From skin-boosting therapies to holistic rejuvenation, experience treatments designed to promote overall health, relaxation, and long-term well-being.
          </p>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-featured">
              Featured Wellness Treatments
            </h2>
            <p className="text-lg text-muted-foreground">
              Cutting-edge wellness therapies for optimal health and longevity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTreatments.map((treatment) => (
              <Card 
                key={treatment.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group" 
                onClick={() => handleTreatmentClick(treatment.id)}
                data-testid={`card-featured-${treatment.id}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-featured-${treatment.id}`}
                  />
                  <Badge className="absolute top-4 right-4 bg-green-600 text-white" data-testid={`badge-featured-${treatment.id}`}>
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-featured-name-${treatment.id}`}>
                    {treatment.name}
                  </h3>
                  <Button variant="outline" size="sm" data-testid={`button-learn-more-${treatment.id}`}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 sticky top-16 bg-background/95 backdrop-blur z-30 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {wellnessCategories.map((category) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="heading-treatments">
              {activeCategory === "all" ? "All Wellness Treatments" : wellnessCategories.find(cat => cat.id === activeCategory)?.name}
            </h2>
            <p className="text-muted-foreground">
              {activeCategory === "all" 
                ? `Showing ${filteredTreatments.length} wellness treatments`
                : wellnessCategories.find(cat => cat.id === activeCategory)?.description
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="grid-treatments">
            {filteredTreatments.map((treatment) => (
              <Card 
                key={treatment.id} 
                className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group" 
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
                    <Badge className="absolute top-3 right-3 bg-green-600 text-white text-xs" data-testid={`badge-treatment-featured-${treatment.id}`}>
                      Popular
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2" data-testid={`text-treatment-name-${treatment.id}`}>
                    {treatment.name}
                  </h3>
                  <p className="text-sm text-muted-foreground capitalize mb-3" data-testid={`text-treatment-category-${treatment.id}`}>
                    {treatment.category.replace('-', ' ')}
                  </p>
                  <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-treatment-${treatment.id}`}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredTreatments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg" data-testid="text-no-treatments">
                No treatments found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-cta">
            Start Your Wellness Journey Today
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Discover how our wellness treatments can enhance your overall health and well-being. Book a consultation with our wellness experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700" data-testid="button-book-consultation">
              Book Wellness Consultation
            </Button>
            <Button variant="outline" size="lg" data-testid="button-view-packages">
              View Wellness Packages
            </Button>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971585857688?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20wellness%20treatments."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default WellnessPage;