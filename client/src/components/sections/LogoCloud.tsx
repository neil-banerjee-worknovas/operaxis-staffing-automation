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
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2 
          className="text-center text-2xl font-bold text-ink mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          data-testid="logo-cloud-heading"
        >
          Trusted by leading employers in Austin, California, and all across USA.
        </motion.h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center justify-items-center">
          {displayLogos.map((logo, index) => (
            <motion.div 
              key={logo.id}
              className="h-20 w-36 flex items-center justify-center bg-white border border-line rounded-lg p-4 hover:border-brand-600 hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`client-logo-${logo.id}`}
            >
              {logo.logo ? (
                <img 
                  src={logo.logo} 
                  alt={`${logo.name} logo`}
                  className="max-h-14 max-w-full object-contain filter brightness-0 contrast-100"
                  style={{ filter: 'brightness(0.2) contrast(1)' }}
                />
              ) : (
                <span className="text-sm font-semibold text-ink">
                  {logo.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
