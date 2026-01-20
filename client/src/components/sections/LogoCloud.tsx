import { motion, useAnimation } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

export default function LogoCloud() {
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();

  const { data: logos = [] } = useQuery<ClientLogo[]>({
    queryKey: ['/api/logos'],
  });

  const fallbackLogos = [
    { id: '1', name: 'Microsoft', logo: '/logos/microsoft.png' },
    { id: '2', name: 'Oracle', logo: '/logos/oracle-new.png' },
    { id: '3', name: 'Pfizer', logo: '/logos/pfizer.png' },
    { id: '4', name: 'IBM', logo: '/logos/ibm.png' },
    { id: '5', name: 'Johnson & Johnson', logo: '/logos/johnson-and-johnson.png' },
    { id: '6', name: 'Dell', logo: '/logos/dell.png' },
    { id: '7', name: 'AT&T', logo: '/logos/att.png' },
    { id: '8', name: 'AbbVie', logo: '/logos/abbvie.png' },
    { id: '9', name: 'United Airlines', logo: '/logos/united.png' },
    { id: '10', name: 'CVS Health', logo: '/logos/cvs-health.png' },
    { id: '11', name: 'Mizuho', logo: '/logos/mizuho.png' },
    { id: '12', name: 'AstraZeneca', logo: '/logos/astrazeneca.png' },
    { id: '13', name: 'FDA', logo: '/logos/fda.png' },
    { id: '14', name: 'Amgen', logo: '/logos/amgen.png' },
    { id: '15', name: 'Southwest Airlines', logo: '/logos/southwest.svg' },
    { id: '16', name: 'Henkel', logo: '/logos/henkel-new.png' },
    { id: '17', name: 'Centene', logo: '/logos/centene.png' },
    { id: '18', name: 'Delta Airlines', logo: '/logos/delta.png' },
    { id: '19', name: 'NTT Data', logo: '/logos/nttdata.png' },
    { id: '20', name: 'US Bank', logo: '/logos/usbank.svg' },
    { id: '21', name: 'JB Hunt', logo: '/logos/jbhunt.png' },
    { id: '22', name: 'Infovision', logo: '/logos/infovision.png' },
    { id: '23', name: 'Yokohama Financial Group', logo: '/logos/yokohama.svg' },
    { id: '24', name: 'Infogain', logo: '/logos/infogain.png' },
    { id: '25', name: 'Hiscox', logo: '/logos/hiscox.png' },
    { id: '26', name: 'Alignment Healthcare', logo: '/logos/alignment-healthcare.png' },
    { id: '27', name: 'GDH', logo: '/logos/gdh.png' },
    { id: '28', name: 'Be The Match', logo: '/logos/bethematch.png' },
    { id: '29', name: 'ESP IT', logo: '/logos/esp-it.png' },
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
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex items-center gap-12"
            animate={isPaused ? {} : {
              x: [0, -(208 * displayLogos.length)] // Move exactly one full set width for seamless loop (w-40 = 160px + 48px gap)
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
                className="h-16 w-40 flex items-center justify-center flex-shrink-0"
                data-testid={`client-logo-${logo.id}`}
              >
                {logo.logo ? (
                  <img
                    src={logo.logo}
                    alt={`${logo.name} logo`}
                    width="160"
                    height="64"
                    className="max-h-14 max-w-full object-contain opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-300"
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
                className="h-16 w-40 flex items-center justify-center flex-shrink-0"
              >
                {logo.logo ? (
                  <img
                    src={logo.logo}
                    alt={`${logo.name} logo`}
                    width="160"
                    height="64"
                    className="max-h-14 max-w-full object-contain opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-300"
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
