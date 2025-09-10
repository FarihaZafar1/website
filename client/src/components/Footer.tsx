import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      href: "https://wa.me/+971-557115393?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services.", 
      icon: "fab fa-whatsapp", 
      label: "WhatsApp",
      color: "hover:text-green-500"
    },
    { 
      href: "https://www.instagram.com/thenovaclinic.ae/", 
      icon: "fab fa-instagram", 
      label: "Instagram",
      color: "hover:text-pink-500"
    },
    { 
      href: "http://www.youtube.com/@thenovaclinic1916", 
      icon: "fab fa-youtube", 
      label: "YouTube",
      color: "hover:text-red-500"
    },
    { 
      href: "https://www.facebook.com/thenovaclinic", 
      icon: "fab fa-facebook", 
      label: "Facebook",
      color: "hover:text-blue-500"
    }
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/aesthetics", label: "Services" },
    { href: "/our-team", label: "Our Team" },
    { href: "/contact", label: "Contact Us" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">Medx Plastic Surgery Clinic</h3>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              Medx Plastic Surgery Clinic , we believe in enhancing your natural beauty through advanced aesthetic treatments and expert care. Our clinic combines state-of-the-art technology with personalized service to help you look and feel your best.

            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-slate-300 transition-colors duration-200 ${link.color}`}
                  aria-label={link.label}
                >
                  <i className={`${link.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="flex items-center">
                <i className="fas fa-phone-alt mr-2 text-white"></i>
                 +971-557115393

              </p>
              <p className="flex items-center">
                <i className="fas fa-envelope mr-2 text-white"></i>
               info@med-x.ae
              </p>
              <p className="flex items-start">
                <i className="fas fa-map-marker-alt mr-2 text-white mt-1"></i>
                <span>
 P.O.Box :128601,Business Bay, Dubai – United Arab Emirates 
</span>
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-slate-600" />
        
        {/* Bottom Section - Centered Copyright */}
        <div className="flex flex-col items-center space-y-4">
          <div className="text-sm text-slate-300 text-center">
            © {currentYear} MEDX Clinic. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="/privacy-policy" className="text-white hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="text-white hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;