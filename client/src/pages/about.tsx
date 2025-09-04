import { useState } from "react";
import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { founders, teamMembers } from "../data/about";

const AboutPage = () => {
  const [activeCategory, setActiveCategory] = useState<'doctors' | 'therapists'>('doctors');

  const filteredTeamMembers = teamMembers.filter(member => 
    activeCategory === 'doctors' ? member.category === 'doctor' : member.category === 'therapist'
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-foreground">About Us</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground" data-testid="heading-page-title">
            About Us
          </h1>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {founders.map((founder, index) => (
            <div key={founder.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid={`label-founder-${founder.id}`}>
                  Our Founder
                </div>
                <h2 className="text-4xl font-bold text-foreground mb-2" data-testid={`heading-founder-name-${founder.id}`}>
                  {founder.name}
                </h2>
                <h3 className="text-xl text-muted-foreground mb-6" data-testid={`text-founder-title-${founder.id}`}>
                  {founder.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid={`text-founder-description-${founder.id}`}>
                  {founder.description}
                </p>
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
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-team">
              OUR TEAM
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="heading-team">
              A Professional Team Of Experienced Plastic Surgeons & Therapists
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Comprising seasoned professionals across various medical disciplines, our staff combines cutting-edge technology with a deep understanding of patient needs to offer treatments that are both effective and tailored to individual health journeys.
            </p>
          </div>

          {/* Team Category Tabs */}
          <div className="flex justify-center mb-12">
            <div className="flex bg-muted rounded-lg p-1">
              <button
                className={`px-6 py-3 rounded-md text-sm font-medium transition-all ${
                  activeCategory === 'doctors'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveCategory('doctors')}
                data-testid="button-category-doctors"
              >
                Doctors
              </button>
              <button
                className={`px-6 py-3 rounded-md text-sm font-medium transition-all ${
                  activeCategory === 'therapists'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveCategory('therapists')}
                data-testid="button-category-therapists"
              >
                Beauty Therapists
              </button>
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
            {filteredTeamMembers.map((member) => (
              <Card key={member.id} className="text-center hover:shadow-lg transition-shadow" data-testid={`card-team-member-${member.id}`}>
                <CardContent className="p-6">
                  <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-team-member-${member.id}`}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2" data-testid={`text-member-name-${member.id}`}>
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid={`text-member-title-${member.id}`}>
                    {member.title}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Book Appointment Button */}
          <div className="text-center">
            <Button size="lg" data-testid="button-book-appointment">
              Book Your Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <InstagramFeed />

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

export default AboutPage;