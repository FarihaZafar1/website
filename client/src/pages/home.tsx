import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { doctors, clinics, testimonials, pressLogos, membershipTiers } from "@/data/home";

const HomePage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleContactClick = (clinic: typeof clinics[0]) => {
    const whatsappUrl = `https://wa.me/${clinic.whatsapp.replace(/\s+/g, '').replace('+', '')}?text=Hi! I'd like to know more about your services at The Nova Clinic. Can you share more details?`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" data-testid="heading-hero">
                A Premier Aesthetic Clinic in Dubai
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Welcome to The Nova Clinic, a premier aesthetic clinic in Dubai, licensed by Ministry of Health and Prevention (MOHAP) renowned destination for world-class aesthetic and cosmetic surgery treatments.
              </p>
              <Button 
                size="lg" 
                className="mr-4 mb-4"
                data-testid="button-about-us"
              >
                About Us
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="mb-4"
                data-testid="button-contact-us"
              >
                Contact Us
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"
                alt="Doctor consulting with patient about aesthetic treatment"
                className="rounded-lg shadow-2xl"
                data-testid="img-hero-doctor"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Press Logos Section */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-foreground mb-8" data-testid="heading-press">
            In the Press
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {pressLogos.map((logo, index) => (
              <div key={index} className="h-12 w-32 bg-muted rounded flex items-center justify-center" data-testid={`logo-press-${index}`}>
                <span className="text-xs text-muted-foreground font-medium">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-our-story">
                OUR STORY
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-our-story">
                A Premier Aesthetic Clinic in Dubai
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Welcome to The Nova Clinic, a premier aesthetic clinic in Dubai, licensed by Ministry of Health and Prevention (MOHAP) renowned destination for world-class aesthetic and cosmetic surgery treatments. With board-certified doctors and beauty therapists, we specialize in transformative beauty and rejuvenation, offering cutting-edge plastic surgery procedures, and non-invasive treatments tailored to deliver visible, natural results.
              </p>
              <Button data-testid="button-learn-more">
                About Us
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
                alt="Doctors at Nova aesthetic clinic in dubai"
                className="rounded-lg shadow-xl"
                data-testid="img-clinic-doctors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Ethos Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
                alt="Regenerative medicine treatment"
                className="rounded-lg shadow-xl"
                data-testid="img-regenerative-medicine"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-ethos">
                ETHOS
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-ethos">
                Revolutionizing Beauty with Regenerative Medicine
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At The Nova Clinic, we have expanded from aesthetics clinic into a full-service aesthetic and wellness clinic in Dubai. While aesthetics remain at our core, we now offer regenerative treatments such as stem cell therapy, exosome therapy, and IV therapy, promoting cellular renewal, longevity, and overall well-being as part of our integrated medical services.
              </p>
              <Button data-testid="button-contact-ethos">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-team">
              OUR TEAM
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-team">
              Expertise, Precision, and Unmatched Care
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our team of board-certified aesthetic doctors and plastic surgeons in Dubai delivers advanced surgical and non-surgical aesthetic and wellness treatments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="text-center hover:shadow-lg transition-shadow" data-testid={`card-doctor-${doctor.id}`}>
                <CardContent className="p-6">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    data-testid={`img-doctor-${doctor.id}`}
                  />
                  <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-doctor-name-${doctor.id}`}>
                    {doctor.name}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-doctor-title-${doctor.id}`}>
                    {doctor.title}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button variant="outline" data-testid="button-view-all-team">
              View All Team
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-why-choose">
              WHY CHOOSE
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-why-choose">
              The Nova Clinic?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6" data-testid="icon-expertise">
                <i className="fas fa-user-md text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="heading-expertise">
                Unparalleled Expertise
              </h3>
              <p className="text-muted-foreground">
                The Nova Clinic in Dubai is home to leading aesthetic surgeons, dermatologists, and regenerative medicine experts, all trained under internationally recognized programs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6" data-testid="icon-technology">
                <i className="fas fa-microscope text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="heading-technology">
                State-of-the-Art Technology
              </h3>
              <p className="text-muted-foreground">
                As a leading aesthetic and wellness clinic, we utilize the latest advancements in aesthetic medicine, from FDA-approved injectables to revolutionary non-invasive treatments.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6" data-testid="icon-wellness">
                <i className="fas fa-heart text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="heading-wellness">
                Aesthetics Meets Holistic Wellness
              </h3>
              <p className="text-muted-foreground">
                At Nova Clinic, we redefine beauty and well-being with state-of-the-art treatments designed for long lasting results. Our clinic takes a holistic approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nova Club Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-nova-club">
              NOVA Club
            </h2>
            <p className="text-lg text-muted-foreground">
              Regular promotions and exclusive invitations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipTiers.map((tier) => (
              <Card key={tier.id} className="text-center hover:shadow-lg transition-shadow" data-testid={`card-membership-${tier.id}`}>
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`heading-membership-${tier.id}`}>
                    {tier.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {tier.description}
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {tier.features.map((feature, index) => (
                      <li key={index} data-testid={`feature-${tier.id}-${index}`}>
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Overview Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-packages">
              Our Packages
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300"
                  alt="Aesthetics Packages"
                  className="w-full h-full object-cover"
                  data-testid="img-aesthetics-packages"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white" data-testid="text-aesthetics-packages">
                    Aesthetics Packages
                  </h3>
                </div>
              </div>
            </Card>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64">
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300"
                  alt="Wellness Packages"
                  className="w-full h-full object-cover"
                  data-testid="img-wellness-packages"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white" data-testid="text-wellness-packages">
                    Wellness Packages
                  </h3>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="text-center">
            <Button data-testid="button-view-all-packages">
              View All Packages
            </Button>
          </div>
        </div>
      </section>

      {/* Clinic Locations Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-locations">
              Our Clinic Locations
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clinics.map((clinic) => (
              <Card key={clinic.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`card-clinic-${clinic.id}`}>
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
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-testimonials">
              Trusted Voices, Proven Service
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 text-center">
              <CardContent>
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-400 text-xl mx-1" data-testid={`star-${i}`}></i>
                  ))}
                </div>
                <blockquote className="text-lg text-muted-foreground mb-6 italic leading-relaxed" data-testid={`text-testimonial-${activeTestimonial}`}>
                  "{testimonials[activeTestimonial].content}"
                </blockquote>
                <cite className="text-foreground font-semibold" data-testid={`text-testimonial-author-${activeTestimonial}`}>
                  {testimonials[activeTestimonial].name}
                </cite>
              </CardContent>
            </Card>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeTestimonial ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                  data-testid={`button-testimonial-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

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

export default HomePage;