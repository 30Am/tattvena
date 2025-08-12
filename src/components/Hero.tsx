import { Button } from "@/components/ui/button";
import { Sparkles, Leaf, Crown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-cream">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-royal-gold/20 animate-float">
            <Sparkles size={32} />
          </div>
          <div className="absolute top-32 right-20 text-royal-burgundy/20 animate-float" style={{ animationDelay: '1s' }}>
            <Leaf size={28} />
          </div>
          <div className="absolute bottom-32 left-1/4 text-royal-navy/20 animate-float" style={{ animationDelay: '2s' }}>
            <Crown size={24} />
          </div>
          <div className="absolute bottom-20 right-1/3 text-royal-forest/20 animate-float" style={{ animationDelay: '0.5s' }}>
            <Sparkles size={20} />
          </div>
        </div>

        {/* Floating product images */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/lovable-uploads/all1.png"
            alt="Premium nuts and seeds floating"
            className="absolute w-24 md:w-32 rounded-xl shadow-elegant opacity-70 animate-float"
            style={{ top: '12%', left: '8%', animationDelay: '0.2s' }}
            aria-hidden="true"
          />
          <img
            src="/lovable-uploads/rm1.png"
            alt="Premium nuts and seeds floating"
            className="absolute w-20 md:w-28 rounded-xl shadow-elegant opacity-70 animate-float"
            style={{ top: '22%', right: '10%', animationDelay: '0.8s' }}
            aria-hidden="true"
          />
          <img
            src="/lovable-uploads/all3.png"
            alt="Premium nuts and seeds floating"
            className="absolute w-16 md:w-24 rounded-xl shadow-elegant opacity-70 animate-float"
            style={{ bottom: '18%', left: '12%', animationDelay: '1.4s' }}
            aria-hidden="true"
          />
          <img
            src="/lovable-uploads/rm2.png"
            alt="Premium nuts and seeds floating"
            className="absolute w-24 md:w-32 rounded-xl shadow-elegant opacity-70 animate-float"
            style={{ bottom: '10%', right: '12%', animationDelay: '2s' }}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <div className="mb-8 animate-fade-in">
            <div className="inline-flex items-center bg-royal-cream/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
              <Crown className="w-4 h-4 text-royal-burgundy mr-2" />
              <span className="text-royal-navy font-elegant font-medium text-sm">Premium Healthy Snacks</span>
            </div>
            
            <h1 className="font-royal text-5xl md:text-7xl font-bold text-royal-navy mb-6 leading-tight">
              <img
                src="/lovable-uploads/a6f68dba-782e-47f0-a025-5a21820d89bb.png"
                alt="Tattvena logo"
                className="block h-16 md:h-24 mx-auto object-contain"
                width="192"
                height="96"
                loading="eager"
                decoding="async"
              />
              <span className="sr-only">Tattvena</span>
              <span className="text-royal-burgundy text-3xl md:text-4xl font-medium block mt-2">
                Rooted in Tradition, Made with Love
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-royal-navy/80 font-elegant leading-relaxed max-w-3xl mx-auto">
              Discover our premium collection of handpicked nuts, seeds, and traditional healthy snacks. 
              Each product crafted with care to bring you the finest quality nature has to offer.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up">
            <Button variant="royal" size="lg" className="px-8 py-6 text-lg">
              Explore Premium Collection
            </Button>
            <Button variant="elegant" size="lg" className="px-8 py-6 text-lg">
              Our Story
            </Button>
          </div>

          {/* Animated Gallery - Seamless Loop */}
<div className="relative w-full overflow-hidden py-4 md:py-6">
  <div className="flex min-w-max animate-marquee">
    {/* First set of images */}
    <img src="/lovable-uploads/a1.png" alt="Assorted premium nuts" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a2.png" alt="Premium cashews" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a3.png" alt="Superfood seeds" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/newpc1.png" alt="Healthy snack mix" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a5.png" alt="Assorted premium nuts" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a6.png" alt="Premium cashews" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />

    {/* Duplicated set of images for seamless loop */}
    <img src="/lovable-uploads/a1.png" alt="Assorted premium nuts" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a2.png" alt="Premium cashews" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a3.png" alt="Superfood seeds" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/newpc1.png" alt="Healthy snack mix" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a5.png" alt="Assorted premium nuts" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
    <img src="/lovable-uploads/a6.png" alt="Premium cashews" aria-hidden="true" className="h-28 w-auto flex-shrink-0 rounded-xl shadow-elegant md:h-36 mx-4" loading="lazy" decoding="async" />
  </div>
</div>
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fade-in">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-royal-gold/20 shadow-elegant hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2">
              <div className="bg-royal-navy/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-royal-forest" />
              </div>
              <h3 className="font-royal text-xl font-semibold text-royal-navy mb-2">100% Natural</h3>
              <p className="text-royal-navy/70 font-elegant">Pure, unprocessed ingredients sourced directly from nature's bounty.</p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-royal-gold/20 shadow-elegant hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2">
              <div className="bg-royal-burgundy/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-royal-burgundy" />
              </div>
              <h3 className="font-royal text-xl font-semibold text-royal-navy mb-2">Premium Quality</h3>
              <p className="text-royal-navy/70 font-elegant">Handpicked selection ensuring only the finest products reach you.</p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-royal-gold/20 shadow-elegant hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2">
              <div className="bg-royal-gold/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-royal-gold" />
              </div>
              <h3 className="font-royal text-xl font-semibold text-royal-navy mb-2">Traditional Wisdom</h3>
              <p className="text-royal-navy/70 font-elegant">Time-honored recipes and preparation methods passed down through generations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;