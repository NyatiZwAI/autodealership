import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { FeaturedVehicles } from "@/components/FeaturedVehicles";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <FeaturedVehicles />
        <Testimonials />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-automotive-dark text-foreground py-8 lg:py-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-3 lg:mb-4">
                <span className="text-lg lg:text-xl font-bold">Proline Auto Dealers</span>
              </div>
              <p className="text-muted-foreground text-sm lg:text-base">
                Your premier destination for luxury and performance vehicles.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 lg:mb-4 text-sm lg:text-base">Quick Links</h4>
              <ul className="space-y-1 lg:space-y-2 text-muted-foreground text-sm lg:text-base">
                <li><a href="#inventory" className="hover:text-primary smooth-transition">Inventory</a></li>
                <li><a href="#financing" className="hover:text-primary smooth-transition">Financing</a></li>
                <li><a href="#about" className="hover:text-primary smooth-transition">About Us</a></li>
                <li><a href="#contact" className="hover:text-primary smooth-transition">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 lg:mb-4 text-sm lg:text-base">Services</h4>
              <ul className="space-y-1 lg:space-y-2 text-muted-foreground text-sm lg:text-base">
                <li><a href="#" className="hover:text-primary smooth-transition">Vehicle Sales</a></li>
                <li><a href="#" className="hover:text-primary smooth-transition">Trade-ins</a></li>
                <li><a href="#" className="hover:text-primary smooth-transition">Service & Repair</a></li>
                <li><a href="#" className="hover:text-primary smooth-transition">Parts & Accessories</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 lg:mb-4 text-sm lg:text-base">Contact Info</h4>
              <div className="space-y-1 lg:space-y-2 text-muted-foreground text-sm lg:text-base">
                <p>📞 (27) 64-892-2055</p>
                <p>📧 sales@prolineautodealers.co.za</p>
                <p>📍 123 Luxury Auto Blvd<br className="hidden lg:block" /><span className="lg:hidden"> </span>City, State 12345</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-6 lg:mt-8 pt-6 lg:pt-8 text-center text-muted-foreground text-sm lg:text-base">
            <p>&copy; 2025 Proline Auto Dealers. All rights reserved. Built with precision and passion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

