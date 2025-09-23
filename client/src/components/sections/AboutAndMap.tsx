import { motion } from "framer-motion";
import { Building, Globe } from "lucide-react";
import globalNetworkMap from "@assets/ChatGPT Image Sep 23, 2025, 11_12_43 PM_1758649389975.png";

export default function AboutAndMap() {
  const locations = [
    {
      city: "Austin, TX",
      type: "Headquarters",
      description: "Strategic operations and client management",
      icon: "primary"
    },
    {
      city: "California",
      type: "Regional Office",
      description: "West Coast operations and tech partnerships",
      icon: "secondary"
    },
    {
      city: "New Delhi & Hyderabad",
      type: "Development Centers",
      description: "Technical talent sourcing and development",
      icon: "amber"
    },
    {
      city: "Dubai, UAE",
      type: "Middle East Hub",
      description: "Regional expansion and partnerships",
      icon: "primary"
    },
  ];

  const iconColors = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    amber: "bg-amber/10 text-amber"
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              className="font-sora font-bold text-4xl text-navy mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              data-testid="about-heading"
            >
              Global Presence, Local Expertise
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              data-testid="about-description"
            >
              Headquartered in Austin, Texas with strategic hubs across the United States, India, and Dubai
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Map Visualization */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-navy/5 to-teal/5 rounded-2xl p-4 border border-border overflow-hidden">
                <div className="text-center mb-4">
                  <h3 className="font-sora font-bold text-xl text-navy mb-2">Global Network</h3>
                  <p className="text-muted-foreground">Interactive map showing our worldwide presence</p>
                </div>
                <div className="relative rounded-lg overflow-hidden">
                  <img 
                    src={globalNetworkMap} 
                    alt="WorkNovas Global Network - Interactive world map showing our worldwide presence with connection lines between offices"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Office Locations */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h3 className="font-sora font-bold text-2xl text-navy mb-6" data-testid="locations-heading">
                  Our Locations
                </h3>
              </div>
              {locations.map((location, index) => (
                <motion.div 
                  key={location.city}
                  className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`location-${index}`}
                >
                  <div className={`w-12 h-12 ${iconColors[location.icon as keyof typeof iconColors]} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg" data-testid={`location-city-${index}`}>
                      {location.city}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-1" data-testid={`location-type-${index}`}>
                      {location.type}
                    </p>
                    <p className="text-muted-foreground text-sm" data-testid={`location-description-${index}`}>
                      {location.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
