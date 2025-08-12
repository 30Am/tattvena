import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PremiumCashews = () => {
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

  const cashewVarieties = [
    {
      id: 1,
      name: "Jumbo Cashews",
      price: "₹1,599",
      originalPrice: "₹1,999",
      image: "/lovable-uploads/cc2.png",
      rating: 4.9,
      reviews: 287,
      badge: "PREMIUM",
      description: "Extra large, buttery cashews sourced from Kerala's finest plantations"
    },
    {
      id: 2,
      name: "Roasted & Salted Cashews",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: "/lovable-uploads/cc3.png",
      rating: 4.8,
      reviews: 234,
      badge: "BESTSELLER",
      description: "Perfectly roasted with a hint of Himalayan salt for enhanced flavor"
    },
    {
      id: 3,
      name: "Raw Cashews",
      price: "₹1,199",
      originalPrice: "₹1,499",
      image: "/lovable-uploads/cc1.png",
      rating: 4.7,
      reviews: 198,
      badge: "ORGANIC",
      description: "Unprocessed, natural cashews rich in vitamins and minerals"
    },
    {
      id: 4,
      name: "Cashew Halves",
      price: "₹999",
      originalPrice: "₹1,299",
      image: "/lovable-uploads/cc4.png",
      rating: 4.6,
      reviews: 156,
      badge: "VALUE",
      description: "Premium quality cashew pieces perfect for cooking and snacking"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-navy/10 via-royal-navy/20 to-royal-navy/30">
      <Header />
      {/* Header */}
      <div className="bg-gradient-to-r from-royal-navy to-royal-burgundy text-white py-12">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <span className="text-white font-elegant font-medium text-sm">Premium Collection</span>
            </div>
            
            <h1 className="font-royal text-5xl md:text-6xl font-bold mb-6">
              Premium Cashews
            </h1>
            
            <p className="text-xl text-white/90 font-elegant max-w-3xl mx-auto">
              Indulge in our finest selection of cashews, sourced from the best plantations and crafted with royal precision.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Royal Elements */}
      <div className="relative">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-royal-navy/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-20 right-1/3 w-24 h-24 bg-royal-burgundy/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cashewVarieties.map((product, index) => (
            <Card 
              key={product.id}
              className="group bg-white/90 backdrop-blur-sm border-2 border-royal-navy/30 shadow-xl hover:shadow-2xl hover:border-royal-navy transition-all duration-500 transform hover:-translate-y-3 overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                <Badge className="absolute top-3 left-3 bg-royal-navy text-white font-elegant font-medium">
                  {product.badge}
                </Badge>

                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white text-royal-navy shadow-md"
                >
                  <Heart className="w-4 h-4" />
                </Button>

                {/* Royal Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-royal-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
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
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-elegant text-sm ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3 className="font-royal text-xl font-semibold text-royal-navy mb-2 group-hover:text-royal-burgundy transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-700 font-elegant text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-royal text-2xl font-bold text-royal-navy">
                      {product.price}
                    </span>
                    <span className="font-elegant text-lg text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    Save 20%
                  </Badge>
                </div>

                <Button 
                  className="w-full bg-royal-navy hover:bg-royal-burgundy text-white group-hover:scale-105 transition-transform"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>

              {/* Royal Decorative Corner */}
              <div className="absolute top-4 right-4 opacity-20">
                <div className="w-16 h-16 border-2 border-royal-navy/40 rounded-full"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Royal Footer Section */}
      <div className="bg-gradient-to-r from-royal-navy to-royal-burgundy text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-royal text-3xl font-bold mb-4">Experience Royal Quality</h2>
          <p className="font-elegant text-lg mb-6 max-w-2xl mx-auto">
            Every cashew is hand-selected and processed with care to ensure you receive only the finest quality.
          </p>
          <Button variant="outline" className="text-white border-white hover:bg-white hover:text-royal-navy">
            Learn About Our Process
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PremiumCashews;