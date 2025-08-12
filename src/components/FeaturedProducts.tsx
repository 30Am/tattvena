import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";


const FeaturedProducts = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAddToCart = (product: any) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be logged in to add items to cart",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }
    
    addToCart({
      id: product.name.toLowerCase().replace(/\s+/g, '-'),
      name: product.name,
      price: parseFloat(product.price.replace('₹', '').replace(',', '')),
      image: product.image,
    });
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart`,
    });
  };

  const products = [
    {
      id: 1,
      name: "Californian Almonds",
      price: "₹899",
      originalPrice: "₹1,199",
      image: "/lovable-uploads/all2.png",
      rating: 4.9,
      reviews: 234,
      badge: "BESTSELLER",
      benefits: ["High in Vitamin E", "Rich in Protein", "High in Dietary Fiber"],
      category: "nuts",
      color: "royal-burgundy"
    },
    {
      id: 2,
      name: "Premium Cashews",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: "/lovable-uploads/cc1.png",
      rating: 4.8,
      reviews: 189,
      badge: "PREMIUM",
      benefits: ["High in Magnesium", "Rich in Protein", "High in Healthy Fats"],
      category: "nuts",
      color: "royal-navy"
    },
    {
      id: 3,
      name: "Raw Mixed Seeds",
      price: "₹699",
      originalPrice: "₹899",
      image: "/lovable-uploads/rm1.png",
      rating: 4.9,
      reviews: 312,
      badge: "NEW",
      benefits: ["Powerhouse of Nutrients", "Rich in Protein", "High in Healthy Fats"],
      category: "seeds",
      color: "royal-forest"
    },
    {
      id: 4,
      name: "Raw Pumpkin Seeds",
      price: "₹599",
      originalPrice: "₹799",
      image: "/lovable-uploads/rm2.png",
      rating: 4.7,
      reviews: 156,
      badge: "ORGANIC",
      benefits: ["High in Magnesium", "Rich in Zinc", "Supports Heart Health"],
      category: "seeds",
      color: "royal-forest"
    }
  ];

  return (
    <section className="py-20 bg-gradient-cream">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
            <Zap className="w-4 h-4 text-royal-burgundy mr-2" />
            <span className="text-royal-navy font-elegant font-medium text-sm">Featured Products</span>
          </div>
          
          <h2 className="font-royal text-4xl md:text-5xl font-bold text-royal-navy mb-6">
            Customer Favorites
          </h2>
          
          <p className="text-xl text-royal-navy/80 font-elegant max-w-3xl mx-auto">
            Handpicked bestsellers loved by our community for their exceptional quality and taste.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product, index) => (
            <Card 
              key={product.id}
              className="group bg-white/90 backdrop-blur-sm border border-royal-cream shadow-elegant hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Badge */}
                <Badge 
                  className={`absolute top-3 left-3 bg-${product.color} text-white font-elegant font-medium`}
                >
                  {product.badge}
                </Badge>

                {/* Wishlist Button */}
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white text-royal-navy shadow-md"
                >
                  <Heart className="w-4 h-4" />
                </Button>

                {/* Quick View Overlay */}
                <div className="absolute inset-0 bg-royal-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-royal-navy">
                    Quick View
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-royal-gold fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-royal-navy/70 font-elegant text-sm ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="font-royal text-xl font-semibold text-royal-navy mb-2 group-hover:text-royal-burgundy transition-colors">
                  {product.name}
                </h3>

                {/* Benefits */}
                <div className="space-y-1 mb-4">
                  {product.benefits.slice(0, 2).map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-royal-navy/70 font-elegant text-sm">
                      <div className="w-1.5 h-1.5 bg-royal-gold rounded-full mr-2"></div>
                      {benefit}
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-royal text-2xl font-bold text-royal-navy">
                      {product.price}
                    </span>
                    <span className="font-elegant text-lg text-royal-navy/50 line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-royal-forest border-royal-forest">
                    Save 25%
                  </Badge>
                </div>

                {/* Add to Cart Button */}
                <Button 
                  variant="royal" 
                  className="w-full group-hover:scale-105 transition-transform"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Shop Now Button */}
        <div className="text-center">
          <Button variant="premium" size="lg" className="px-8 py-6 text-lg">
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;