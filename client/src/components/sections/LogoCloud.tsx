import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

export default function LogoCloud() {
  const { data: logos = [] } = useQuery<ClientLogo[]>({
    queryKey: ['/api/logos'],
  });

  const fallbackLogos = [
    { id: '1', name: 'FDA', logo: 'FDA' },
    { id: '2', name: 'Centene', logo: 'Centene' },
    { id: '3', name: 'AT&T', logo: 'AT&T' },
    { id: '4', name: 'United Airlines', logo: 'United' },
    { id: '5', name: 'JB Hunt', logo: 'JB Hunt' },
    { id: '6', name: 'Mizuho', logo: 'Mizuho' },
  ];

  const displayLogos = logos.length > 0 ? logos : fallbackLogos;

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2 
          className="text-center text-2xl font-bold text-ink mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          data-testid="logo-cloud-heading"
        >
          Trusted by leading employers in Texas, California, and all across USA.
        </motion.h2>
        
        {/* Sliding Logo Container */}
        <div className="relative">
          <motion.div 
            className="flex items-center gap-12"
            animate={{
              x: [0, -(176 * displayLogos.length)] // Move exactly one full set width for seamless loop
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: displayLogos.length * 2.5, // Smooth, consistent speed
                ease: "linear",
              },
            }}
          >
            {/* First set of logos */}
            {displayLogos.map((logo) => (
              <div 
                key={`first-${logo.id}`}
                className="h-16 w-32 flex items-center justify-center flex-shrink-0"
                data-testid={`client-logo-${logo.id}`}
              >
                {logo.logo ? (
                  <img 
                    src={logo.logo} 
                    alt={`${logo.name} logo`}
                    width="128"
                    height="48"
                    className="max-h-12 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-sm font-semibold text-ink whitespace-nowrap">
                    {logo.name}
                  </span>
                )}
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {displayLogos.map((logo) => (
              <div 
                key={`second-${logo.id}`}
                className="h-16 w-32 flex items-center justify-center flex-shrink-0"
              >
                {logo.logo ? (
                  <img 
                    src={logo.logo} 
                    alt={`${logo.name} logo`}
                    width="128"
                    height="48"
                    className="max-h-12 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-sm font-semibold text-ink whitespace-nowrap">
                    {logo.name}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
