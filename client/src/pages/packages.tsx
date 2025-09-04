import { useState } from "react";
import Header from "@/components/Header";
import PackageCard from "@/components/PackageCard";
import CombinationPackages from "@/components/CombinationPackages";
import InstagramFeed from "@/components/InstagramFeed";
import TermsModal from "@/components/TermsModal";
import { treatments, categories } from "@/data/treatments";

const PackagesPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  const filteredTreatments = activeCategory === "all" 
    ? treatments 
    : treatments.filter(treatment => treatment.category === activeCategory);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handlePackageSelect = (treatmentId: string, packageCount: number) => {
    // TODO: Implement package selection logic and booking system
    console.log(`Selected: ${treatmentId} - Pack of ${packageCount}`);
    alert(`Selected: ${treatmentId} - Pack of ${packageCount}`);
  };

  const handleShowTerms = (treatmentId: string) => {
    setSelectedTreatment(treatmentId);
    setIsTermsModalOpen(true);
  };

  const handleComboSelect = (comboName: string) => {
    // TODO: Implement combination package selection
    console.log(`Selected combo: ${comboName}`);
    alert(`Selected combo: ${comboName}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="#" className="hover:text-foreground">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-foreground">Packages</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-page-title">
            Treatment Packages
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Discover our curated treatment packages designed to enhance your natural beauty and wellness journey. 
            Save more with our exclusive package deals.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-tab px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? "active bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
                onClick={() => handleCategoryChange(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Wellness Coming Soon Section */}
        <div className="mb-12 bg-gradient-to-r from-accent to-muted rounded-lg p-8 text-center">
          <div className="inline-block p-6 bg-card rounded-full mb-6">
            <i className="fas fa-leaf text-4xl text-secondary"></i>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4" data-testid="heading-wellness-coming-soon">
            Our Wellness packages are Coming Soon!
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            They're on the way, designed to refresh, rejuvenate, and elevate your well-being. Stay tuned!
          </p>
          <button 
            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-notify-wellness"
          >
            Notify Me
          </button>
        </div>

        {/* Treatment Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" data-testid="grid-treatments">
          {filteredTreatments.map((treatment) => (
            <div key={treatment.id} className="fade-in">
              <PackageCard
                treatment={treatment}
                onPackageSelect={handlePackageSelect}
                onShowTerms={handleShowTerms}
              />
            </div>
          ))}
        </div>

        {/* Combination Packages */}
        <CombinationPackages onComboSelect={handleComboSelect} />

        {/* Instagram Feed */}
        <InstagramFeed />
      </main>

      {/* Terms Modal */}
      <TermsModal
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        treatmentName={selectedTreatment || undefined}
      />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971585857688?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default PackagesPage;
