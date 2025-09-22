import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { 
  Cloud, 
  Database, 
  Shield, 
  GitBranch, 
  Bug, 
  Brain, 
  CheckCircle, 
  Smartphone 
} from "lucide-react";

interface Specialty {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const iconMap = {
  cloud: Cloud,
  database: Database,
  shield: Shield,
  gitBranch: GitBranch,
  bug: Bug,
  brain: Brain,
  checkCircle: CheckCircle,
  smartphone: Smartphone,
};

const colorMap = {
  primary: "from-primary to-secondary",
  secondary: "from-secondary to-teal",
  amber: "from-amber-500 to-orange-500",
  purple: "from-primary to-purple-600",
  green: "from-green-500 to-secondary",
  pink: "from-purple-600 to-pink-600",
  blue: "from-blue-500 to-primary",
  orange: "from-orange-500 to-amber-500",
};

export default function SpecialtiesGrid() {
  const { data: specialties = [] } = useQuery<Specialty[]>({
    queryKey: ['/api/specialties'],
  });

  const fallbackSpecialties = [
    { id: '1', name: 'Cloud Engineering', description: 'AWS, Azure, GCP specialists', icon: 'cloud', color: 'primary' },
    { id: '2', name: 'Data Engineering', description: 'Big data, analytics, ML', icon: 'database', color: 'secondary' },
    { id: '3', name: 'Cybersecurity', description: 'Security, compliance, risk', icon: 'shield', color: 'amber' },
    { id: '4', name: 'DevOps', description: 'CI/CD, automation, infrastructure', icon: 'gitBranch', color: 'purple' },
    { id: '5', name: 'Quality Assurance', description: 'Testing, automation, QA', icon: 'bug', color: 'green' },
    { id: '6', name: 'AI/GenAI', description: 'Machine learning, AI models', icon: 'brain', color: 'pink' },
    { id: '7', name: 'Project Management', description: 'Agile, scrum, delivery', icon: 'checkCircle', color: 'blue' },
    { id: '8', name: 'Mobile/Web', description: 'Full-stack development', icon: 'smartphone', color: 'orange' },
  ];

  const displaySpecialties = specialties.length > 0 ? specialties : fallbackSpecialties;

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="font-sora font-bold text-4xl text-navy mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            data-testid="specialties-heading"
          >
            Technology Specialties
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="specialties-description"
          >
            Expert talent across the most in-demand technology domains
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displaySpecialties.map((specialty, index) => {
            const IconComponent = iconMap[specialty.icon as keyof typeof iconMap] || Cloud;
            const colorClass = colorMap[specialty.color as keyof typeof colorMap] || "from-primary to-secondary";
            
            return (
              <motion.div
                key={specialty.id}
                className="bg-card border border-border rounded-xl p-6 text-center card-hover"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                data-testid={`specialty-card-${specialty.id}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${colorClass} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="text-white w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg mb-2" data-testid={`specialty-name-${specialty.id}`}>
                  {specialty.name}
                </h3>
                <p className="text-muted-foreground text-sm" data-testid={`specialty-description-${specialty.id}`}>
                  {specialty.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
