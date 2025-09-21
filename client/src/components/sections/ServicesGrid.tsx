import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { 
  Handshake, 
  UserPlus, 
  Users, 
  Layers, 
  Search, 
  FileText, 
  Bot, 
  Award 
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const iconMap = {
  handshake: Handshake,
  userPlus: UserPlus,
  users: Users,
  layers: Layers,
  search: Search,
  fileText: FileText,
  bot: Bot,
  award: Award,
};

export default function ServicesGrid() {
  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const fallbackServices = [
    { id: '1', name: 'Contract Staffing', description: 'Flexible workforce solutions for project-based needs', icon: 'handshake' },
    { id: '2', name: 'Contract-to-Hire', description: 'Evaluate talent before permanent placement', icon: 'userPlus' },
    { id: '3', name: 'Direct Hire', description: 'Permanent placements for critical roles', icon: 'users' },
    { id: '4', name: 'Dedicated Pods', description: 'Complete development teams on-demand', icon: 'layers' },
    { id: '5', name: 'RPO Services', description: 'Recruitment process outsourcing solutions', icon: 'search' },
    { id: '6', name: 'H-1B Support', description: 'Visa sponsorship and immigration assistance', icon: 'fileText' },
    { id: '7', name: 'AI/Engineering', description: 'Cutting-edge AI and engineering talent', icon: 'bot' },
    { id: '8', name: 'TechCred', description: 'Technical credentialing and certification', icon: 'award' },
  ];

  const displayServices = services.length > 0 ? services : fallbackServices;

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="font-sora font-bold text-4xl text-navy mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            data-testid="services-heading"
          >
            Our Services
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="services-description"
          >
            Comprehensive staffing solutions tailored to your technology needs
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayServices.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Handshake;
            
            return (
              <motion.div
                key={service.id}
                className="bg-card border border-border rounded-xl p-6 card-hover"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                data-testid={`service-card-${service.id}`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="text-primary w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2" data-testid={`service-name-${service.id}`}>
                  {service.name}
                </h3>
                <p className="text-muted-foreground text-sm" data-testid={`service-description-${service.id}`}>
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
