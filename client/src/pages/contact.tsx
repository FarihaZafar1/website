import { useState } from "react";
import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { clinics } from "../data/home";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    clinic: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message. We'll get back to you soon!");
  };

  const handleWhatsAppContact = (clinic: typeof clinics[0]) => {
    const whatsappUrl = `https://wa.me/${clinic.whatsapp.replace(/\s+/g, '').replace('+', '')}?text=Hi! I'd like to know more about your services at The Nova Clinic. Can you share more details?`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-foreground">Contact</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-page-title">
            How can we help?
          </h1>
          <p className="text-lg text-muted-foreground">
            If you have any questions, please complete the contact form below. A member of our concierge team will get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="heading-contact-form">
                  Contact Us
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" data-testid="label-name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" data-testid="label-email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" data-testid="label-phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="clinic" data-testid="label-clinic">Preferred Clinic</Label>
                      <select
                        id="clinic"
                        name="clinic"
                        value={formData.clinic}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm"
                        data-testid="select-clinic"
                      >
                        <option value="">Select a clinic</option>
                        {clinics.map((clinic) => (
                          <option key={clinic.id} value={clinic.id}>
                            {clinic.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message" data-testid="label-message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your inquiry..."
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button type="submit" className="w-full" data-testid="button-submit">
                    Send Message
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-muted-foreground mb-4">Or</p>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.open('https://wa.me/971585857688?text=Hi! I\'d like to know more about your services.', '_blank')}
                    data-testid="button-whatsapp-enquire"
                  >
                    <i className="fab fa-whatsapp mr-2 text-green-500"></i>
                    Enquire on WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="heading-get-in-touch">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground mb-6">
                  Visit one of our clinic locations or reach out to us through any of the contact methods below.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-phone text-primary"></i>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-muted-foreground">+971 58 585 7688</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fas fa-envelope text-primary"></i>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-muted-foreground">info@thenovaclinic.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <i className="fab fa-whatsapp text-primary"></i>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">WhatsApp</p>
                    <p className="text-muted-foreground">+971 58 585 7688</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Locations */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-locations">
              Our Clinic Locations
            </h2>
            <p className="text-lg text-muted-foreground">
              Visit us at any of our convenient Dubai locations
            </p>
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
                      <i className="fas fa-phone mr-2 text-primary w-4"></i>
                      <span data-testid={`text-clinic-phone-${clinic.id}`}>{clinic.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="fab fa-whatsapp mr-2 text-primary w-4"></i>
                      <span data-testid={`text-clinic-whatsapp-${clinic.id}`}>{clinic.whatsapp}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-envelope mr-2 text-primary w-4"></i>
                      <span data-testid={`text-clinic-email-${clinic.id}`}>{clinic.email}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleWhatsAppContact(clinic)}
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

export default ContactPage;