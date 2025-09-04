import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { pressArticles, pressLogos } from "../data/press";

const PressPage = () => {
  const handleArticleClick = (url: string) => {
    window.open(url, '_blank');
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
            <span className="text-foreground">In The Press</span>
          </nav>
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-page-title">
            In The Press
          </h1>
          <p className="text-lg text-muted-foreground max-w-4xl">
            The Nova Clinic is internationally recognized by the press for its expertise with cosmetic treatments, wellness programs and overall health services. Following are some of the experts of the Nova Clinic being featured in the local and international media.
          </p>
        </div>
      </section>

      {/* Press Logos Marquee */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden">
            <div className="flex animate-scroll">
              {[...pressLogos, ...pressLogos, ...pressLogos].map((logo, index) => (
                <div 
                  key={`${logo.name}-${index}`} 
                  className="flex-none w-48 h-24 mx-8 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
                  data-testid={`logo-press-${index}`}
                >
                  <div className="bg-muted rounded-lg p-4 w-full h-full flex items-center justify-center">
                    <span className="text-sm font-medium text-muted-foreground">{logo.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Press Articles */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="grid-press-articles">
            {pressArticles.map((article) => (
              <Card 
                key={article.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group" 
                onClick={() => handleArticleClick(article.url)}
                data-testid={`card-press-${article.id}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-press-${article.id}`}
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg p-2">
                    <img
                      src={article.publicationLogo}
                      alt={article.publication}
                      className="h-6 w-auto"
                      data-testid={`logo-publication-${article.id}`}
                    />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <span className="font-medium" data-testid={`text-publication-${article.id}`}>
                      {article.publication}
                    </span>
                    <span className="mx-2">•</span>
                    <span data-testid={`text-press-date-${article.id}`}>{article.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-3" data-testid={`text-press-title-${article.id}`}>
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4" data-testid={`text-press-excerpt-${article.id}`}>
                    {article.excerpt}
                  </p>
                  <Button variant="outline" size="sm" data-testid={`button-read-article-${article.id}`}>
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-recognition">
            Internationally Recognized Excellence
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our commitment to exceptional aesthetic and wellness treatments has earned recognition from leading publications worldwide. We continue to set new standards in beauty and healthcare innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" data-testid="button-book-consultation">
              Book Consultation
            </Button>
            <Button variant="outline" size="lg" data-testid="button-view-treatments">
              View Our Treatments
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

export default PressPage;