import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  ArrowLeft,
  MessageCircle,
  Star,
  Users,
  Award,
  Headphones
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Our Store",
      details: ["123 Organic Boulevard", "Green Valley, Mumbai 400001", "Maharashtra, India"],
      color: "royal-burgundy"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 22 2345 6789", "Toll Free: 1800-123-4567"],
      color: "royal-navy"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: ["hello@tattvena.com", "support@tattvena.com", "orders@tattvena.com"],
      color: "royal-forest"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 8:00 PM", "Saturday: 10:00 AM - 6:00 PM", "Sunday: 11:00 AM - 5:00 PM"],
      color: "royal-gold"
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "50,000+", label: "Happy Customers" },
    { icon: <Star className="w-8 h-8" />, number: "4.9", label: "Average Rating" },
    { icon: <Award className="w-8 h-8" />, number: "15+", label: "Years Experience" },
    { icon: <Headphones className="w-8 h-8" />, number: "24/7", label: "Customer Support" }
  ];

  const faqs = [
    {
      question: "Do you offer bulk discounts?",
      answer: "Yes, we offer attractive discounts for bulk orders. Contact us for custom pricing."
    },
    {
      question: "What are your shipping charges?",
      answer: "Free shipping on orders above ₹999. Standard delivery charges apply for smaller orders."
    },
    {
      question: "Do you have a return policy?",
      answer: "Yes, we offer a 30-day return policy for all our products. Items must be in original condition."
    },
    {
      question: "Are your products organic certified?",
      answer: "Most of our products are organic certified. Check individual product pages for certification details."
    }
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

          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
              <MessageCircle className="w-4 h-4 text-royal-burgundy mr-2" />
              <span className="text-royal-navy font-elegant font-medium text-sm">Get In Touch</span>
            </div>
            
            <h1 className="font-royal text-5xl md:text-6xl font-bold text-royal-navy mb-6">
              Contact Us
            </h1>
            
            <p className="text-xl text-royal-navy/80 font-elegant leading-relaxed max-w-3xl mx-auto">
              We'd love to hear from you. Get in touch with our team for any questions, 
              support, or to learn more about our premium organic products.
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-royal-gold/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-royal-burgundy/10 rounded-full blur-xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gradient-royal rounded-full text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="font-royal text-3xl font-bold text-royal-navy mb-2">
                  {stat.number}
                </div>
                <div className="font-elegant text-royal-navy/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-gradient-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="font-royal text-3xl font-bold text-royal-navy mb-4">
                  Send us a Message
                </h2>
                <p className="font-elegant text-royal-navy/70">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <Card className="p-8 bg-white/90 backdrop-blur-sm border border-royal-cream shadow-elegant">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-royal-navy font-elegant font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-royal-navy font-elegant font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-royal-navy font-elegant font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-royal-navy font-elegant font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="How can we help you?"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-royal-navy font-elegant font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      required
                      className="w-full resize-none"
                    />
                  </div>

                  <Button type="submit" variant="royal" size="lg" className="w-full">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-8">
                <h2 className="font-royal text-3xl font-bold text-royal-navy mb-4">
                  Get in Touch
                </h2>
                <p className="font-elegant text-royal-navy/70">
                  Visit our store, call us, or drop an email. We're here to help you.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="p-6 bg-white/90 backdrop-blur-sm border border-royal-cream hover:shadow-royal transition-all duration-300">
                    <div className={`inline-flex p-3 rounded-full bg-gradient-to-br from-${info.color} to-${info.color}/80 text-white mb-4`}>
                      {info.icon}
                    </div>
                    <h3 className="font-royal text-lg font-semibold text-royal-navy mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="font-elegant text-royal-navy/70 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <Card className="p-6 bg-white/90 backdrop-blur-sm border border-royal-cream">
                <h3 className="font-royal text-lg font-semibold text-royal-navy mb-4">
                  Find Us Here
                </h3>
                <div className="w-full h-64 bg-gradient-to-br from-royal-cream to-royal-cream/50 rounded-lg flex items-center justify-center border border-royal-gold/20">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-royal-burgundy mx-auto mb-3" />
                    <p className="font-elegant text-royal-navy/70">
                      Interactive Map Coming Soon
                    </p>
                    <Badge variant="outline" className="mt-2 text-royal-navy border-royal-navy">
                      123 Organic Boulevard, Mumbai
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-royal-cream/80 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-royal-gold/30">
              <MessageCircle className="w-4 h-4 text-royal-burgundy mr-2" />
              <span className="text-royal-navy font-elegant font-medium text-sm">Frequently Asked</span>
            </div>
            <h2 className="font-royal text-4xl md:text-5xl font-bold text-royal-navy mb-6">
              Common Questions
            </h2>
            <p className="text-xl text-royal-navy/80 font-elegant max-w-3xl mx-auto">
              Quick answers to questions you may have about our products and services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 bg-gradient-to-br from-white to-royal-cream/20 border border-royal-cream hover:shadow-royal transition-all duration-300">
                <h3 className="font-royal text-lg font-semibold text-royal-navy mb-3">
                  {faq.question}
                </h3>
                <p className="font-elegant text-royal-navy/70 leading-relaxed">
                  {faq.answer}
                </p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-elegant text-royal-navy/70 mb-4">
              Still have questions? We're here to help!
            </p>
            <Button variant="outline" className="border-royal-navy text-royal-navy hover:bg-royal-navy hover:text-white">
              <Mail className="w-4 h-4 mr-2" />
              Email Support
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;