import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";

interface CandidateStory {
  id: string;
  name: string;
  role: string;
  quote: string;
  initial: string;
  rating: number;
}

export default function CandidateStories() {
  const { data: stories = [] } = useQuery<CandidateStory[]>({
    queryKey: ['/api/candidate-stories'],
  });

  const fallbackStories = [
    {
      id: '1',
      name: 'Sai Krishna',
      role: 'Senior Data Engineer',
      quote: 'WorkNovas transformed my career trajectory. From struggling to find the right opportunities to landing my dream role at a Fortune 500 company.',
      initial: 'S',
      rating: 5
    },
    {
      id: '2',
      name: 'Bhanu Prakash',
      role: 'Cloud Architect',
      quote: 'The career advisory program was exactly what I needed. Professional guidance, interview prep, and placement support all in one package.',
      initial: 'B',
      rating: 5
    },
    {
      id: '3',
      name: 'Madhubabu Reddy',
      role: 'DevOps Engineer',
      quote: 'WorkNovas doesn\'t just find you a job, they build your career. The ongoing support and network access are invaluable.',
      initial: 'M',
      rating: 5
    },
  ];

  const displayStories = stories.length > 0 ? stories : fallbackStories;

  const avatarColors = [
    "from-primary to-secondary",
    "from-secondary to-teal",
    "from-amber to-orange-500"
  ];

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
            data-testid="candidate-stories-heading"
          >
            Candidate Success Stories
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            data-testid="candidate-stories-description"
          >
            Real stories from professionals who accelerated their careers with WorkNovas
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayStories.map((story, index) => (
            <motion.div
              key={story.id}
              className="bg-card border border-border rounded-xl p-6 card-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`candidate-story-${story.id}`}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${avatarColors[index % avatarColors.length]} rounded-full flex items-center justify-center`}>
                  <span className="text-white font-semibold text-lg">{story.initial}</span>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold" data-testid={`candidate-name-${story.id}`}>
                    {story.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`candidate-role-${story.id}`}>
                    {story.role}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground italic mb-4" data-testid={`candidate-quote-${story.id}`}>
                "{story.quote}"
              </p>
              <div className="flex text-amber text-sm" data-testid={`candidate-rating-${story.id}`}>
                {[...Array(story.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
