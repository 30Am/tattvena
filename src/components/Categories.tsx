import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Star } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Premium Nuts",
      description: "Handpicked almonds, cashews, and pistachios",
      color: "from-royal-burgundy via-royal-burgundy/90 to-royal-gold/80",
      textColor: "text-white",
      accent: "border-royal-gold",
      products: ["Californian Almonds", "Premium Cashews", "Californian Pistachios"],
      icon: "🌰"
    },
    {
      id: 2,
      name: "Super Seeds",
      description: "Nutrient-rich pumpkin, chia, and flax seeds",
      color: "from-royal-forest via-royal-navy/80 to-royal-forest/90",
      textColor: "text-white",
      accent: "border-royal-cream",
      products: ["Raw Pumpkin Seeds", "Raw Chia Seeds", "Raw Flax Seeds"],
      icon: "🌱"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-royal-cream/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
            <Star className="w-4 h-4 text-royal-burgundy mr-2" />
            <span className="text-royal-navy font-elegant font-medium text-sm">Premium Categories</span>
          </div>
          
          <h2 className="font-royal text-4xl md:text-5xl font-bold text-royal-navy mb-6">
            Discover Our Royal Collections
          </h2>
          
          <p className="text-xl text-royal-navy/80 font-elegant max-w-3xl mx-auto">
            Each category represents our commitment to quality, tradition, and the finest ingredients nature provides.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {categories.map((category, index) => (
            <Card 
              key={category.id} 
              className={`relative overflow-hidden bg-gradient-to-br ${category.color} border-2 ${category.accent} group hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative p-8 h-full flex flex-col">
                {/* Category Icon */}
                <div className="text-6xl mb-4 animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                  {category.icon}
                </div>

                {/* Category Info */}
                <div className="flex-grow">
                  <h3 className="font-royal text-2xl font-bold text-white mb-3">
                    {category.name}
                  </h3>
                  <p className="text-white/90 font-elegant mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Product List */}
                  <div className="space-y-2 mb-6">
                    {category.products.map((product, idx) => (
                      <div key={idx} className="flex items-center text-royal-navy font-elegant text-sm font-medium bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 mb-2 shadow-sm border border-white/50">
                        <div className="w-1.5 h-1.5 bg-royal-gold rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-royal-navy">{product}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  variant="outline" 
                  className="self-start text-royal-navy border-royal-navy/30 hover:bg-white/10 hover:border-white/50 hover:text-white transition-all duration-300 group-hover:scale-105"
                  onClick={() => {
                    if (category.id === 2) {
                      window.location.href = '/categories/premium-cashews';
                    } else if (category.id === 1) {
                      window.location.href = '/categories/californian-almonds';
                    }
                  }}
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 opacity-20">
                <div className="w-20 h-20 border border-white/30 rounded-full"></div>
              </div>
              <div className="absolute bottom-4 left-4 opacity-10">
                <div className="w-16 h-16 border border-white/30 rounded-full"></div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <Button variant="royal" size="lg" className="px-8 py-6 text-lg">
            View All Categories
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;