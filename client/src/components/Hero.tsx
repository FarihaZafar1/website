import { motion } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";

interface HeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
}

const Hero = ({ title, subtitle, imageUrl, imageAlt }: HeroProps) => {
  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt={imageAlt}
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
        <div className="text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl text-white mb-8 leading-relaxed max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="px-8 py-3 bg-primary text-white hover:bg-primary/90"
            onClick={() =>
              window.open(
                "https://wa.me/+971-557115393?text=Hi!%20I%27d%20like%20to%20book%20a%20consultation.",
                "_blank"
              )
            }
          >
            Book a Consultation
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
