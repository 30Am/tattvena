import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, ShoppingCart, Star, Crown } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CalifornianAlmonds = () => {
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

  const almondVarieties = [
    {
      id: 1,
      name: "California Supreme Almonds",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: "/lovable-uploads/all2.png",
      rating: 4.9,
      reviews: 324,
      badge: "ROYAL",
      description: "Premium whole almonds from California's finest orchards, rich in Vitamin E"
    },
    {
      id: 2,
      name: "Roasted Almonds",
      price: "₹999",
      originalPrice: "₹1,299",
      image: "/lovable-uploads/all4.png",
      rating: 4.8,
      reviews: 267,
      badge: "BESTSELLER",
      description: "Perfectly roasted almonds with a delightful crunch and natural flavors"
    },
    {
      id: 3,
      name: "Sliced Almonds",
      price: "₹899",
      originalPrice: "₹1,199",
      image: "/lovable-uploads/all1.png",
      rating: 4.7,
      reviews: 189,
      badge: "PREMIUM",
      description: "Thinly sliced almonds perfect for baking, garnishing, and culinary creations"
    },
    {
      id: 4,
      name: "Blanched Almonds",
      price: "₹1,199",
      originalPrice: "₹1,499",
      image: "/lovable-uploads/all3.png",
      rating: 4.6,
      reviews: 198,
      badge: "ORGANIC",
      description: "Skin-removed premium almonds with a smooth texture and pure taste"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900/10 via-red-800/15 to-red-900/20">
      <Header />
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Crown className="w-4 h-4 mr-2" />
              <span className="text-white font-elegant font-medium text-sm">Royal Heritage</span>
            </div>
            
            <h1 className="font-royal text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent">
              Californian Almonds
            </h1>
            
            <p className="text-xl text-white/90 font-elegant max-w-3xl mx-auto">
              From the sun-kissed orchards of California, experience almonds of unparalleled quality and taste.
            </p>
          </div>
        </div>
        
        {/* Royal Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 border border-white/20 rounded-full"></div>
      </div>

      {/* Floating Royal Elements */}
      <div className="relative">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-red-900/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-20 right-1/4 w-32 h-32 bg-red-800/25 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-1/2 w-28 h-28 bg-red-700/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {almondVarieties.map((product, index) => (
            <Card 
              key={product.id}
              className="group bg-white/95 backdrop-blur-sm border-2 border-red-900/30 shadow-2xl hover:shadow-red-900/20 hover:border-red-800 transition-all duration-500 transform hover:-translate-y-4 overflow-hidden relative"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Royal Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/5 to-transparent"></div>
              
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-115 transition-transform duration-700"
                />
                
                <Badge className="absolute top-3 left-3 bg-red-900 text-white font-elegant font-medium shadow-lg">
                  {product.badge}
                </Badge>

                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute top-3 right-3 bg-white/95 hover:bg-white text-red-900 shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart className="w-4 h-4" />
                </Button>

                {/* Royal Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-800/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                  <Button className="text-white bg-white/20 border-white hover:bg-white hover:text-red-900 backdrop-blur-sm">
                    Quick View
                  </Button>
                </div>
                
                {/* Royal Crown Icon */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                  <Crown className="w-16 h-16 text-white" />
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 relative z-10">
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-elegant text-sm ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3 className="font-royal text-xl font-semibold text-red-900 mb-2 group-hover:text-red-800 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-700 font-elegant text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-royal text-2xl font-bold text-red-900">
                      {product.price}
                    </span>
                    <span className="font-elegant text-lg text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">
                    Save 25%
                  </Badge>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 text-white group-hover:scale-105 transition-all duration-300 shadow-lg"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Royal Cart
                </Button>
              </div>

              {/* Royal Decorative Elements */}
              <div className="absolute -top-2 -right-2 w-20 h-20 border-2 border-red-800/30 rounded-full opacity-60"></div>
              <div className="absolute -bottom-2 -left-2 w-16 h-16 border-2 border-red-900/30 rounded-full opacity-40"></div>
            </Card>
          ))}
        </div>
      </div>

      {/* Royal Heritage Section */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
          <h2 className="font-royal text-4xl font-bold mb-6">Royal Californian Heritage</h2>
          <p className="font-elegant text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
            Our almonds are sourced from the renowned orchards of California, where generations of expertise 
            meet modern sustainable farming practices to deliver nuts of exceptional quality and taste.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" className="text-white border-white hover:bg-white hover:text-red-900">
              Our Story
            </Button>
            <Button className="bg-white/20 text-white hover:bg-white hover:text-red-900 backdrop-blur-sm">
              Quality Promise
            </Button>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-32 h-32 border border-white/20 rounded-full animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-24 h-24 border border-white/20 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>
      <Footer />
    </div>
  );
};

export default CalifornianAlmonds;