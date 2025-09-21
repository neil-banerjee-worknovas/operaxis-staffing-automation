import { motion } from "framer-motion";

export default function MetricsBand() {
  const metrics = [
    { value: "40%", label: "faster time-to-hire" },
    { value: "95%", label: "retention at 12 months" },
    { value: "100%", label: "compliance (E-Verify, background, H-1B/visa)" },
  ];

  return (
    <section className="bg-white py-12 border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div 
                className="text-4xl font-bold text-navy font-sora" 
                data-testid={`metric-value-${index}`}
              >
                {metric.value}
              </div>
              <div 
                className="text-muted-foreground"
                data-testid={`metric-label-${index}`}
              >
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
