import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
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
    const whatsappUrl = `https://wa.me/${clinic.whatsapp.replace(/\s+/g, '').replace('+', '')}?text=Hi! I'd like to know more about your services at MEDX Clinic. Can you share more details?`;
    window.open(whatsappUrl, '_blank');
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
        {/* Aesthetic Banner Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0BKpU7tqG5gOPj_7uraDmfY2IRO1mmbpWfQ&s"
            alt="Modern office with people working"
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
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center h-full">
          <div className="text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
              We’d love to hear from you
            </h1>
            <p className="text-xl text-primary mb-8 leading-relaxed max-w-4xl mx-auto">
              We’re here to help and advise, so please get in touch to find out more
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-3 bg-primary text-primary-foreground hover:bg-brown-hover"
                                onClick={() => window.open('https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20book%20a%20consultation.', '_blank')}
              >
               Book a Consultation
              </Button>
            </div>
        </motion.div>
      </section>

      

      {
        /* Contact Form & Info */
      }
      <motion.section
        ref={useRef(null)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUpVariants}
        className="py-16"
        style={{backgroundColor: "#F5E6D3"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className="flex items-center h-full">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <nav className="text-sm text-muted-foreground mb-4" data-testid="breadcrumb">
                  <a href="/" className="hover:text-primary">Home</a> 
                  <span className="mx-2">/</span> 
                  <span className="text-primary">Contact</span>
                </nav>
                <h1 className="text-4xl font-bold text-primary mb-4" data-testid="heading-page-title">
                  How can we help?
                </h1>
                <p className="text-lg text-muted-foreground">
                  If you have any questions, please complete the contact form below. A member of our concierge team will get back to you as soon as possible.
                </p>
              </div>
            </motion.div>
            {/* Contact Form */}
            <motion.div
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}>
              <Card className="lg:w-full">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-primary mb-6" data-testid="heading-contact-form">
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
                      onClick={() => window.open('https://wa.me/971557115393?text=Hi! I\'d like to know more about your services.', '_blank')}
                      data-testid="button-whatsapp-enquire"
                    >
                      <i className="fab fa-whatsapp mr-2 text-green-500"></i>
                      Enquire on WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Clinic Locations */}
      <motion.section
        ref={useRef(null)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUpVariants}
        className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4" data-testid="heading-locations">
              Our Clinic Locations
            </h2>
            <p className="text-lg text-muted-foreground">
              Visit us at any of our convenient Dubai locations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clinics.map((clinic) => (
              <motion.div
                key={clinic.id}
                ref={useRef(null)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeInUpVariants}>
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
                    <h3 className="text-xl font-semibold text-primary mb-2" data-testid={`text-clinic-name-${clinic.id}`}>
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
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Instagram Feed */}
      <InstagramFeed />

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

export default ContactPage;