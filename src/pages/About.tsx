import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Heart,
  Leaf,
  Users,
  Award,
  Target,
  Globe,
  Shield,
  Star,
  Calendar,
  MapPin,
  Coffee,
  Lightbulb
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Organic First",
      description: "We believe in the power of natural, organic ingredients that nourish both body and soul.",
      color: "royal-forest"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Quality Promise",
      description: "Every product undergoes rigorous testing to ensure it meets our highest quality standards.",
      color: "royal-burgundy"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Focus",
      description: "Supporting local farmers and communities is at the heart of everything we do.",
      color: "royal-navy"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Transparency",
      description: "We maintain complete transparency in our sourcing, processing, and quality control.",
      color: "royal-gold"
    }
  ];

  

  const timeline = [
    {
      year: "2008",
      title: "The Beginning",
      description: "Started as a small family business with a dream to bring pure, organic products to Indian households."
    },
    {
      year: "2012",
      title: "First Certification",
      description: "Received our first organic certification and expanded to premium nuts and seeds category."
    },
    {
      year: "2016",
      title: "Digital Transformation",
      description: "Launched our online platform, making quality organic products accessible nationwide."
    },
    {
      year: "2019",
      title: "Community Impact",
      description: "Partnered with 500+ organic farmers, creating sustainable livelihoods in rural communities."
    },
    {
      year: "2021",
      title: "Innovation Lab",
      description: "Established our R&D facility for developing new organic products and sustainable packaging."
    },
    {
      year: "2024",
      title: "Global Vision",
      description: "Expanding internationally while maintaining our commitment to quality and sustainability."
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Customers", icon: <Users className="w-6 h-6" /> },
    { number: "500+", label: "Partner Farmers", icon: <Leaf className="w-6 h-6" /> },
    { number: "15+", label: "Years Experience", icon: <Calendar className="w-6 h-6" /> },
    { number: "25+", label: "Premium Products", icon: <Award className="w-6 h-6" /> },
    { number: "12", label: "States Covered", icon: <MapPin className="w-6 h-6" /> },
    { number: "4.9", label: "Customer Rating", icon: <Star className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-royal-cream via-white to-royal-cream/50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23f4f1ea%22%20fill-opacity%3D%220.3%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center mb-8">
            <Link to="/" className="flex items-center text-royal-navy hover:text-royal-burgundy transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="font-elegant">Back to Home</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
                <Lightbulb className="w-4 h-4 text-royal-burgundy mr-2" />
                <span className="text-royal-navy font-elegant font-medium text-sm">Our Story</span>
              </div>
              
              <h1 className="font-royal text-5xl md:text-6xl font-bold text-royal-navy mb-6">
                About Tattvena
              </h1>
              
              <p className="text-xl text-royal-navy/80 font-elegant leading-relaxed mb-8">
                Rooted in tradition, growing with innovation. We've been bringing you the finest organic 
                nuts, seeds, and natural products for over 15 years, connecting ancient wisdom with modern wellness.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button variant="royal" size="lg">
                  <Globe className="w-5 h-5 mr-2" />
                  Our Mission
                </Button>
                <Button variant="outline" size="lg" className="border-royal-navy text-royal-navy hover:bg-royal-navy hover:text-white">
                  <Coffee className="w-5 h-5 mr-2" />
                  Meet the Team
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="lovable-uploads/all1.png" 
                  alt="Organic farming"
                  className="rounded-lg shadow-elegant transform hover:scale-105 transition-transform duration-300"
                />
                <img 
                  src="lovable-uploads/cc3.png" 
                  alt="Natural landscape"
                  className="rounded-lg shadow-elegant transform hover:scale-105 transition-transform duration-300 mt-8"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-royal-gold/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-royal-gold/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-royal-burgundy/10 rounded-full blur-xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        {/* Floating Images */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Left Floating Image */}
          <div className="absolute top-10 left-10 w-32 h-32 opacity-20 animate-float" style={{ animationDelay: '0s' }}>
            <img 
              src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=200&h=200&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-full shadow-xl"
            />
          </div>
          
          {/* Top Right Floating Image */}
          <div className="absolute top-20 right-20 w-24 h-24 opacity-30 animate-float" style={{ animationDelay: '1s' }}>
            <img 
              src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=150&h=150&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-lg shadow-lg transform rotate-12"
            />
          </div>
          
          {/* Middle Left Floating Image */}
          <div className="absolute top-1/2 left-5 w-20 h-20 opacity-25 animate-float" style={{ animationDelay: '2s' }}>
            <img 
              src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=120&h=120&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-full shadow-md"
            />
          </div>
          
          {/* Middle Right Floating Image */}
          <div className="absolute top-1/3 right-10 w-28 h-28 opacity-20 animate-float" style={{ animationDelay: '3s' }}>
            <img 
              src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=180&h=180&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-lg shadow-xl transform -rotate-6"
            />
          </div>
          
          {/* Bottom Left Floating Image */}
          <div className="absolute bottom-10 left-1/4 w-36 h-36 opacity-15 animate-float" style={{ animationDelay: '4s' }}>
            <img 
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=220&h=220&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-full shadow-2xl"
            />
          </div>
          
          {/* Bottom Right Floating Image */}
          <div className="absolute bottom-20 right-1/4 w-22 h-22 opacity-25 animate-float" style={{ animationDelay: '5s' }}>
            <img 
              src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=140&h=140&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-lg shadow-lg transform rotate-45"
            />
          </div>
          
          {/* Additional floating elements */}
          <div className="absolute top-40 left-1/3 w-16 h-16 opacity-20 animate-float" style={{ animationDelay: '6s' }}>
            <img 
              src="https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=100&h=100&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-full shadow-md"
            />
          </div>
          
          <div className="absolute bottom-40 right-1/3 w-26 h-26 opacity-20 animate-float" style={{ animationDelay: '7s' }}>
            <img 
              src="https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=160&h=160&fit=crop" 
              alt="Floating decoration"
              className="w-full h-full object-cover rounded-lg shadow-xl transform -rotate-12"
            />
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-royal rounded-full text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="font-royal text-2xl md:text-3xl font-bold text-royal-navy mb-2">
                  {stat.number}
                </div>
                <div className="font-elegant text-royal-navy/70 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gradient-cream relative overflow-hidden">
        {/* Floating Images Background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large floating tree */}
          <div className="absolute top-10 left-10 w-40 h-40 opacity-15 animate-float" style={{ animationDelay: '0s' }}>
            <img 
              src="/lovable-uploads/e52cd4c1-57da-463f-87bd-a0d0534ff058.png" 
              alt="Floating tree"
              className="w-full h-full object-cover rounded-2xl shadow-2xl transform rotate-12"
            />
          </div>
          
          {/* Forest landscape */}
          <div className="absolute top-20 right-5 w-32 h-24 opacity-20 animate-float" style={{ animationDelay: '1.5s' }}>
            <img 
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=150&fit=crop" 
              alt="Forest landscape"
              className="w-full h-full object-cover rounded-lg shadow-xl transform -rotate-6"
            />
          </div>
          
          {/* Organic nuts */}
          <div className="absolute top-1/3 left-5 w-28 h-28 opacity-25 animate-float" style={{ animationDelay: '3s' }}>
            <img 
              src="https://images.unsplash.com/photo-1508747703725-719777637510?w=180&h=180&fit=crop" 
              alt="Organic nuts"
              className="w-full h-full object-cover rounded-full shadow-lg"
            />
          </div>
          
          {/* Seeds and grains */}
          <div className="absolute top-40 right-20 w-24 h-32 opacity-18 animate-float" style={{ animationDelay: '2s' }}>
            <img 
              src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=150&h=200&fit=crop" 
              alt="Seeds and grains"
              className="w-full h-full object-cover rounded-2xl shadow-md transform rotate-45"
            />
          </div>
          
          {/* Mountain vista */}
          <div className="absolute bottom-40 left-1/4 w-36 h-24 opacity-12 animate-float" style={{ animationDelay: '4s' }}>
            <img 
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=220&h=150&fit=crop" 
              alt="Mountain vista"
              className="w-full h-full object-cover rounded-xl shadow-xl transform -rotate-12"
            />
          </div>
          
          {/* Organic farm */}
          <div className="absolute bottom-20 right-10 w-30 h-30 opacity-22 animate-float" style={{ animationDelay: '5.5s' }}>
            <img 
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=180&h=180&fit=crop" 
              alt="Organic farming"
              className="w-full h-full object-cover rounded-lg shadow-2xl transform rotate-12"
            />
          </div>
          
          {/* Herbal elements */}
          <div className="absolute top-60 left-1/3 w-20 h-28 opacity-20 animate-float" style={{ animationDelay: '6s' }}>
            <img 
              src="https://images.unsplash.com/photo-1515705576963-95cad62945b6?w=120&h=170&fit=crop" 
              alt="Herbal elements"
              className="w-full h-full object-cover rounded-full shadow-lg transform rotate-45"
            />
          </div>
          
          {/* Natural textures */}
          <div className="absolute bottom-32 right-1/3 w-26 h-20 opacity-15 animate-float" style={{ animationDelay: '7s' }}>
            <img 
              src="https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=160&h=120&fit=crop" 
              alt="Natural textures"
              className="w-full h-full object-cover rounded-2xl shadow-md transform -rotate-45"
            />
          </div>
          
          {/* Sunlight through leaves */}
          <div className="absolute top-32 right-1/4 w-22 h-22 opacity-25 animate-float" style={{ animationDelay: '8s' }}>
            <img 
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=140&h=140&fit=crop" 
              alt="Sunlight through leaves"
              className="w-full h-full object-cover rounded-full shadow-xl"
            />
          </div>
          
          {/* Organic produce */}
          <div className="absolute bottom-60 left-10 w-18 h-24 opacity-20 animate-float" style={{ animationDelay: '9s' }}>
            <img 
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=110&h=150&fit=crop" 
              alt="Organic produce"
              className="w-full h-full object-cover rounded-lg shadow-lg transform rotate-12"
            />
          </div>
          
          {/* Additional scattered elements */}
          <div className="absolute top-3/4 left-1/2 w-16 h-16 opacity-18 animate-float" style={{ animationDelay: '10s' }}>
            <img 
              src="https://images.unsplash.com/photo-1585238341710-4d3ff484184d?w=100&h=100&fit=crop" 
              alt="Natural elements"
              className="w-full h-full object-cover rounded-full shadow-md"
            />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
              <Target className="w-4 h-4 text-royal-burgundy mr-2" />
              <span className="text-royal-navy font-elegant font-medium text-sm">Our Values</span>
            </div>
            <h2 className="font-royal text-4xl md:text-5xl font-bold text-royal-navy mb-6">
              What Drives Us
            </h2>
            <p className="text-xl text-royal-navy/80 font-elegant max-w-3xl mx-auto">
              Every decision we make is guided by our core values that have shaped Tattvena since day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 bg-white/90 backdrop-blur-sm border border-royal-cream hover:shadow-royal transition-all duration-500 transform hover:-translate-y-2 text-center">
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br from-${value.color} to-${value.color}/80 text-white mb-6`}>
                  {value.title === "Trust & Transparency" ? (
                    <img 
                      src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=100&h=100&fit=crop" 
                      alt="Trust & Transparency logo"
                      className="w-8 h-8 object-cover rounded-full"
                    />
                  ) : (
                    value.icon
                  )}
                </div>
                <h3 className="font-royal text-xl font-semibold text-royal-navy mb-4">
                  {value.title}
                </h3>
                <p className="font-elegant text-royal-navy/70 leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="lovable-uploads/newpc1.png" 
                alt="Mountain landscape representing our journey"
                className="rounded-lg shadow-elegant w-full"
              />
            </div>
            <div>
              <Badge variant="outline" className="mb-6 text-royal-burgundy border-royal-burgundy">
                Our Journey
              </Badge>
              <h2 className="font-royal text-4xl font-bold text-royal-navy mb-6">
                From Humble Beginnings to National Impact
              </h2>
              <p className="font-elegant text-royal-navy/80 leading-relaxed mb-6">
                Founded in 2008 by a family passionate about traditional Indian wellness practices, 
                Tattvena began as a small venture in Mumbai. Our founder, Priya Sharma, grew up in a 
                household where the healing power of nuts, seeds, and natural ingredients was deeply valued.
              </p>
              <p className="font-elegant text-royal-navy/80 leading-relaxed mb-8">
                Today, we work directly with over 500 organic farmers across India, ensuring fair trade 
                practices while bringing you products that are not just healthy, but tell a story of 
                sustainability and community empowerment.
              </p>
              <Button variant="outline" className="border-royal-navy text-royal-navy hover:bg-royal-navy hover:text-white">
                Read Our Full Story
              </Button>
            </div>
          </div>
        </div>
      </section>

     

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-royal-cream/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
              <Calendar className="w-4 h-4 text-royal-burgundy mr-2" />
              <span className="text-royal-navy font-elegant font-medium text-sm">Our Timeline</span>
            </div>
            <h2 className="font-royal text-4xl md:text-5xl font-bold text-royal-navy mb-6">
              Milestones That Matter
            </h2>
            <p className="text-xl text-royal-navy/80 font-elegant max-w-3xl mx-auto">
              Key moments in our journey that have shaped Tattvena into what it is today.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-royal rounded-full"></div>
              
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="p-6 bg-white/90 backdrop-blur-sm border border-royal-cream shadow-elegant hover:shadow-royal transition-all duration-300">
                      <Badge variant="outline" className="mb-3 text-royal-burgundy border-royal-burgundy">
                        {item.year}
                      </Badge>
                      <h3 className="font-royal text-xl font-semibold text-royal-navy mb-3">
                        {item.title}
                      </h3>
                      <p className="font-elegant text-royal-navy/70 leading-relaxed">
                        {item.description}
                      </p>
                    </Card>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-royal-gold rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-royal-navy to-royal-burgundy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-royal text-4xl md:text-5xl font-bold mb-6">
            Join Our Organic Journey
          </h2>
          <p className="text-xl text-white/90 font-elegant max-w-3xl mx-auto mb-8">
            Become part of a community that values health, sustainability, and the power of nature's finest offerings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-royal-navy">
              Explore Products
            </Button>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="bg-white text-royal-navy hover:bg-white/90">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;