import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const features = [
  {
    icon: "🏆",
    title: "Premium Quality",
    description: "Every vehicle undergoes rigorous inspection to ensure the highest quality standards."
  },
  {
    icon: "🛡️",
    title: "Warranty Protection",
    description: "Comprehensive warranty coverage for peace of mind with every purchase."
  },
  {
    icon: "💎",
    title: "Luxury Experience",
    description: "White-glove service from selection to delivery, ensuring exceptional experience."
  },
  {
    icon: "🔧",
    title: "Expert Service",
    description: "Certified technicians and state-of-the-art service facilities for all your needs."
  },
  {
    icon: "💰",
    title: "Financing Options",
    description: "Flexible financing solutions tailored to fit your budget and preferences."
  },
  {
    icon: "⚡",
    title: "Quick Delivery",
    description: "Fast and secure delivery service right to your doorstep or our showroom."
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="text-gradient">Proline Auto Dealers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence, 
            quality, and customer satisfaction.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full text-center border-border/50 hover:border-primary/50 smooth-transition hover:shadow-lg group">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4 group-hover:animate-float">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary smooth-transition">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
