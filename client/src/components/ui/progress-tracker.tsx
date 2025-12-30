import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface ProgressStep {
  id: string;
  title: string;
  completed: boolean;
  current: boolean;
}

interface ProgressTrackerProps {
  steps: ProgressStep[];
}

export default function ProgressTracker({ steps }: ProgressTrackerProps) {
  return (
    <div className="flex items-center justify-between max-w-4xl mx-auto mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <motion.div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                step.completed
                  ? "bg-green-500 border-green-500 text-white"
                  : step.current
                  ? "bg-primary border-primary text-white"
                  : "bg-gray-100 border-gray-300 text-gray-400"
              }`}
              initial={false}
              animate={{
                scale: step.current ? 1.1 : 1,
                backgroundColor: step.completed
                  ? "hsl(215, 87%, 35%)"
                  : step.current
                  ? "hsl(215, 87%, 35%)"
                  : "#FFFFFF",
              }}
              transition={{ duration: 0.3 }}
            >
              {step.completed ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <span className="text-sm font-semibold">{index + 1}</span>
              )}
            </motion.div>
            <span
              className={`mt-2 text-xs font-medium ${
                step.current || step.completed ? "text-gray-900" : "text-gray-400"
              }`}
            >
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 mx-4">
              <motion.div
                className="h-0.5 bg-gray-200 rounded-full overflow-hidden"
                initial={false}
              >
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{
                    width: step.completed ? "100%" : "0%",
                  }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </motion.div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}