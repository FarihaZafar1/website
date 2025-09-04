import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const socialLinks = [
    { 
      href: "https://wa.me/971585857688?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services.", 
      icon: "fab fa-whatsapp", 
      label: "WhatsApp" 
    },
    { 
      href: "https://www.instagram.com/thenovaclinic.ae/", 
      icon: "fab fa-instagram", 
      label: "Instagram" 
    },
    { 
      href: "http://www.youtube.com/@thenovaclinic1916", 
      icon: "fab fa-youtube", 
      label: "YouTube" 
    },
    { 
      href: "https://www.facebook.com/thenovaclinic", 
      icon: "fab fa-linkedin", 
      label: "LinkedIn" 
    }
  ];

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/aesthetic-treatments", label: "Aesthetics" },
    { href: "/wellness-treatments", label: "Wellness" },
    { href: "/packages", label: "Packages", active: true },
    { href: "/contact", label: "Contact" }
  ];

  const mediaSubLinks = [
    { href: "/blog", label: "Blog" },
    { href: "/in-the-press", label: "Press" }
  ];

  return (
    <>
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary" data-testid="logo">The Nova Clinic</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors ${
                    link.active
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="relative group">
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="nav-link-media"
                >
                  Media
                </a>
                <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {mediaSubLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent"
                      data-testid={`nav-sublink-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </nav>

            {/* Social Icons */}
            <div className="hidden md:flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                  data-testid={`social-link-${social.label.toLowerCase()}`}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMobileMenuOpen(true)}
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`mobile-menu md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-card shadow-xl ${
            isMobileMenuOpen ? "open" : ""
          }`}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-primary">Menu</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground"
                data-testid="button-close-mobile-menu"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`block transition-colors ${
                    link.active
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </a>
              ))}
              {mediaSubLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-muted-foreground hover:text-foreground transition-colors ml-4"
                  data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex space-x-4 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                  data-testid={`mobile-social-${social.label.toLowerCase()}`}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </header>
    </>
  );
};

export default Header;
