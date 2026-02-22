import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import { toast, Toaster } from 'sonner';

const HERO_IMAGES = [
  '/assets/uploads/IMG-20250923-WA0005-2.jpg',
  '/assets/uploads/WALK-IN-WARDROBE-Brisbane-Ascona-Interiors-3.jpg',
];

const ROTATION_INTERVAL = 5000; // 5 seconds

function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  // Detect scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // For now, just log to console (as specified in requirements)
    console.log('Form submitted:', formData);
    toast.success('Thank you! We will contact you soon for your free quote.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      
      {/* Header Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/uploads/Ascona-Interiors-Logo_-Kitchen-renovation-Yeronga-QLD-1.png"
              alt="Ascona Interiors Logo"
              className="h-12 w-auto object-contain"
            />
            <span className="font-display text-xl font-bold text-primary hidden sm:inline">
              Ascona Interiors
            </span>
          </div>
          
          <div className="flex gap-2 sm:gap-6">
            <button
              onClick={() => scrollToSection('home')}
              className="font-body text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="font-body text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="font-body text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
          </div>
        </nav>
      </header>

      <main className="bg-grain">
        {/* Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          {/* Image Carousel Background */}
          <div className="absolute inset-0">
            {HERO_IMAGES.map((image, index) => (
              <div
                key={image}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image}
                  alt={`Ascona Interiors showcase ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
              </div>
            ))}
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {HERO_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'bg-secondary w-12'
                    : 'bg-background/50 hover:bg-background/80'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-background mb-6 leading-tight">
              Ascona Interiors
            </h1>
            <p className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-background mb-8 leading-snug">
              Leading Built-in Walk In Wardrobes Specialist Tarragindi
            </p>
            <p className="font-body text-lg sm:text-xl text-background/90 mb-10 max-w-2xl mx-auto">
              Transform your space with custom-crafted wardrobes designed for elegance, functionality, and lasting quality.
            </p>
            <Button
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="font-body text-lg px-8 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Get Your Free Quote
            </Button>
            
            <button
              onClick={() => scrollToSection('about')}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-bounce"
              aria-label="Scroll to about section"
            >
              <ChevronDown className="w-8 h-8 text-background" />
            </button>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-20 sm:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center text-gradient-wood mb-4">
                About Us
              </h2>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-primary mb-12 leading-snug max-w-4xl mx-auto">
                Ascona Interiors- Leading Built-in Walk In Wardrobes Specialist Tarragindi
              </p>

              <div className="prose prose-lg max-w-3xl mx-auto mb-16">
                <p className="font-body text-lg text-muted-foreground leading-relaxed text-center">
                  At Ascona Interiors, we specialize in creating bespoke built-in wardrobes and walk-in closets
                  that combine exceptional craftsmanship with functional design. Serving Tarragindi and the
                  surrounding Brisbane area, we bring decades of expertise to every project, transforming ordinary
                  spaces into extraordinary storage solutions.
                </p>
              </div>

              {/* Service Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="pt-6">
                    <h3 className="font-display text-2xl font-semibold text-primary mb-3">
                      Custom Design
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Every wardrobe is tailored to your exact specifications, style preferences, and spatial requirements.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="pt-6">
                    <h3 className="font-display text-2xl font-semibold text-primary mb-3">
                      Quality Craftsmanship
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Premium materials and meticulous attention to detail ensure lasting beauty and durability.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="pt-6">
                    <h3 className="font-display text-2xl font-semibold text-primary mb-3">
                      Local Expertise
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Proudly serving Tarragindi and Brisbane with personalized service and expert installation.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {HERO_IMAGES.map((image, index) => (
                  <div
                    key={image}
                    className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
                  >
                    <img
                      src={image}
                      alt={`Ascona Interiors project ${index + 1}`}
                      className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <p className="font-body text-background font-medium">
                        {index === 0 && 'Professional Workshop'}
                        {index === 1 && 'Walk-in Wardrobe Excellence'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="py-20 sm:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center text-gradient-wood mb-4">
                Contact Us
              </h2>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-primary mb-4 leading-snug max-w-4xl mx-auto">
                Ascona Interiors- Leading Built-in Walk In Wardrobes Specialist Tarragindi
              </p>
              <p className="font-body text-xl text-center text-accent font-semibold mb-12">
                Request Your Free Quote Today
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <Card className="bg-card shadow-xl">
                  <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name" className="font-body text-base font-medium">
                          Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="mt-2 font-body"
                          placeholder="Your full name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="font-body text-base font-medium">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="mt-2 font-body"
                          placeholder="your.email@example.com"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="font-body text-base font-medium">
                          Phone *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-2 font-body"
                          placeholder="0400 000 000"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message" className="font-body text-base font-medium">
                          Message
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          className="mt-2 font-body resize-none"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full font-body text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      >
                        Submit Free Quote Request
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <div className="space-y-8">
                  <Card className="bg-card shadow-xl">
                    <CardContent className="pt-6">
                      <h3 className="font-display text-2xl font-semibold text-primary mb-6">
                        Get In Touch
                      </h3>

                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <MapPin className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-body font-semibold text-foreground mb-1">
                              Workshop Address
                            </p>
                            <p className="font-mono text-sm text-muted-foreground">
                              187 Hyde Rd, Yeronga QLD 4104, Australia
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <Mail className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-body font-semibold text-foreground mb-1">
                              Email
                            </p>
                            <a
                              href="mailto:mnjovinov@gmail.com"
                              className="font-mono text-sm text-accent hover:underline"
                            >
                              mnjovinov@gmail.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <Phone className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="font-body font-semibold text-foreground mb-1">
                              Mobile
                            </p>
                            <a
                              href="tel:0418722287"
                              className="font-mono text-sm text-accent hover:underline"
                            >
                              0418 722 287
                            </a>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary text-primary-foreground shadow-xl">
                    <CardContent className="pt-6">
                      <h3 className="font-display text-xl font-semibold mb-4">
                        Why Choose Ascona Interiors?
                      </h3>
                      <ul className="space-y-3 font-body text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-secondary text-lg">✓</span>
                          <span>Over 20 years of experience in custom wardrobe design</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary text-lg">✓</span>
                          <span>Premium quality materials and finishes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary text-lg">✓</span>
                          <span>Personalized design consultation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary text-lg">✓</span>
                          <span>Expert installation by qualified craftsmen</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary text-lg">✓</span>
                          <span>Competitive pricing with transparent quotes</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-foreground text-background py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-body text-sm text-center sm:text-left">
                © 2026 Ascona Interiors. All rights reserved.
              </p>
              <p className="font-body text-sm text-center sm:text-right">
                Built with ❤️ using{' '}
                <a
                  href="https://caffeine.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
