import { Crown, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-royal-navy text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-royal-gold rounded-lg p-2">
                <Crown className="w-6 h-6 text-royal-navy" />
              </div>
              <div>
                <h3 className="font-royal text-2xl font-bold">Tattvena</h3>
                <p className="text-royal-cream/80 text-sm font-elegant">Rooted in Tradition</p>
              </div>
            </div>
            <p className="text-royal-cream/80 font-elegant leading-relaxed mb-6">
              Premium healthy snacks crafted with love and rooted in tradition. 
              Bringing you the finest quality nuts, seeds, and natural treats.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-royal-cream hover:text-royal-gold hover:bg-royal-cream/10">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-royal-cream hover:text-royal-gold hover:bg-royal-cream/10">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-royal-cream hover:text-royal-gold hover:bg-royal-cream/10">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-royal text-lg font-semibold mb-6 text-royal-gold">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Home</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Products</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Categories</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">About Us</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Contact</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Blog</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-royal text-lg font-semibold mb-6 text-royal-gold">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Premium Nuts</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Super Seeds</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Royal Mix</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Dried Fruits</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Trail Mixes</a></li>
              <li><a href="#" className="text-royal-cream/80 hover:text-royal-gold transition-colors font-elegant">Gift Boxes</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-royal text-lg font-semibold mb-6 text-royal-gold">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-royal-gold mt-1 flex-shrink-0" />
                <p className="text-royal-cream/80 font-elegant">
                  123 Heritage Lane<br />
                  Traditional District<br />
                  Mumbai, India 400001
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-royal-gold flex-shrink-0" />
                <p className="text-royal-cream/80 font-elegant">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-royal-gold flex-shrink-0" />
                <p className="text-royal-cream/80 font-elegant">hello@tattvena.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-royal-cream/20 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="font-royal text-2xl font-semibold mb-3 text-royal-gold">Stay Connected</h4>
            <p className="text-royal-cream/80 font-elegant mb-6">
              Subscribe to our newsletter for exclusive offers, new products, and wellness tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-royal-cream/10 border border-royal-cream/30 text-royal-cream placeholder:text-royal-cream/60 focus:outline-none focus:border-royal-gold font-elegant"
              />
              <Button variant="royal" className="bg-royal-gold text-royal-navy hover:bg-royal-gold/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-royal-cream/20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-royal-cream/60 font-elegant text-sm mb-4 md:mb-0">
              © 2024 Tattvena. All rights reserved. Made with ❤️ in India.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-royal-cream/60 hover:text-royal-gold transition-colors font-elegant text-sm">Privacy Policy</a>
              <a href="#" className="text-royal-cream/60 hover:text-royal-gold transition-colors font-elegant text-sm">Terms of Service</a>
              <a href="#" className="text-royal-cream/60 hover:text-royal-gold transition-colors font-elegant text-sm">Shipping Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;