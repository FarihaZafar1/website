import { instagramPosts } from "../data/treatments";
import { motion } from "framer-motion";
import { useRef } from "react";

const InstagramFeed = () => {
  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      ref={useRef(null)}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeInUpVariants}
      className="py-16"
      style={{backgroundColor: "#F5E6D3"}}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-primary mb-4" data-testid="heading-instagram">
          @thenovaclinic.ae
        </h2>
        <p className="text-lg text-muted-foreground mb-6">
          Follow us on Instagram to stay up to date and see the latest treatments.
        </p>
        <a
          href="https://www.instagram.com/thenovaclinic.ae/"
          className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:from-pink-600 hover:to-purple-700 transition-all"
          data-testid="link-instagram-follow"
        >
          <i className="fab fa-instagram mr-2"></i>
          Follow on Instagram
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {instagramPosts.map((post) => (
          <motion.div
            key={post.id}
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
            data-testid={`card-instagram-post-${post.id}`}>
            <a
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-48 overflow-hidden rounded-t-lg"
              data-testid={`instagram-post-link-${post.id}`}>
              <img
                src={post.coverImage}
                alt={`Instagram post cover ${post.id}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
              />
            </a>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default InstagramFeed;
