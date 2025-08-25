import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export const ContactSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6">
              Ready to Drive Away <span className="text-gradient">With Your Car?</span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground mb-6 lg:mb-8">
              Get in touch with our expert team today. We're here to help you 
              find the perfect vehicle that matches your lifestyle and budget.
            </p>
            
            <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full automotive-gradient flex items-center justify-center text-lg lg:text-xl">
                  📞
                </div>
                <div>
                  <h4 className="font-semibold text-sm lg:text-base">Call Us</h4>
                  <p className="text-muted-foreground text-sm lg:text-base">(27) 64-892-2055</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full automotive-gradient flex items-center justify-center text-lg lg:text-xl">
                  📧
                </div>
                <div>
                  <h4 className="font-semibold text-sm lg:text-base">Email Us</h4>
                  <p className="text-muted-foreground text-sm lg:text-base">info@prolineautodealers.co.za</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full automotive-gradient flex items-center justify-center text-lg lg:text-xl">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold text-sm lg:text-base">Visit Our Showroom</h4>
                  <p className="text-muted-foreground text-sm lg:text-base">123 Luxury Auto Blvd, City, State 12345</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Showroom Hours</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>11:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right content - Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-border/50 hover:border-primary/50 smooth-transition">
              <CardHeader>
                <CardTitle className="text-2xl">Get a Quote</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">First Name</label>
                      <Input placeholder="John" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Last Name</label>
                      <Input placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input type="email" placeholder="john@example.com" />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone</label>
                    <Input type="tel" placeholder="(27) 00-000-0000" />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Interested Vehicle</label>
                    <Input placeholder="Premium Sport Sedan" />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea 
                      placeholder="Tell us about your requirements..."
                      className="min-h-[100px]"
                    />
                  </div>
                  
                  <Button className="w-full automotive-gradient text-lg py-6">
                    Request Quote
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
