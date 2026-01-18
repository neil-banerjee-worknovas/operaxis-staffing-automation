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
    { id: '1', name: 'FDA', logo: '/logos/fda.png' },
    { id: '2', name: 'Centene', logo: '/logos/centene.png' },
    { id: '3', name: 'AT&T', logo: '/logos/att.png' },
    { id: '4', name: 'United Airlines', logo: '/logos/united.png' },
    { id: '5', name: 'JB Hunt', logo: '/logos/jbhunt.png' },
    { id: '6', name: 'Mizuho', logo: '/logos/mizuho.png' },
    { id: '7', name: 'IBM', logo: '/logos/ibm.png' },
    { id: '8', name: 'Microsoft', logo: '/logos/microsoft.png' },
    { id: '9', name: 'Oracle', logo: '/logos/oracle-new.png' },
    { id: '10', name: 'Dell', logo: '/logos/dell.png' },
    { id: '11', name: 'Henkel', logo: '/logos/henkel-new.png' },
    { id: '12', name: 'NTT Data', logo: '/logos/nttdata.png' },
    { id: '13', name: 'Infovision', logo: '/logos/infovision.png' },
    { id: '14', name: 'Infogain', logo: '/logos/infogain.png' },
    { id: '15', name: 'Alignment Healthcare', logo: '/logos/alignment-healthcare.png' },
    { id: '16', name: 'Be The Match', logo: '/logos/bethematch.png' },
    { id: '17', name: 'GDH', logo: '/logos/gdh.png' },
    { id: '18', name: 'ESP IT', logo: '/logos/esp-it.png' },
    { id: '19', name: 'Southwest Airlines', logo: '/logos/southwest.svg' },
    { id: '20', name: 'Delta Airlines', logo: '/logos/delta.png' },
    { id: '21', name: 'US Bank', logo: '/logos/usbank.svg' },
    { id: '22', name: 'Yokohama Financial Group', logo: '/logos/yokohama.svg' },
    { id: '23', name: 'Hiscox', logo: '/logos/hiscox.png' },
    { id: '24', name: 'AbbVie', logo: '/logos/abbvie.png' },
    { id: '25', name: 'Pfizer', logo: '/logos/pfizer.png' },
    { id: '26', name: 'AstraZeneca', logo: '/logos/astrazeneca.png' },
    { id: '27', name: 'Amgen', logo: '/logos/amgen.png' },
    { id: '28', name: 'CVS Health', logo: '/logos/cvs-health.png' },
    { id: '29', name: 'Johnson & Johnson', logo: '/logos/johnson-and-johnson.png' },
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
