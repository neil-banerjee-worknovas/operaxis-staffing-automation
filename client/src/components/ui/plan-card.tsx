import { motion } from "framer-motion";
import { CheckCircle, Star } from "lucide-react";

interface PlanCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  selected: boolean;
  popular?: boolean;
  onClick: () => void;
}

export default function PlanCard({
  title,
  price,
  description,
  features,
  selected,
  popular = false,
  onClick,
}: PlanCardProps) {
  return (
    <motion.div
      className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
        selected
          ? "border-primary bg-primary/5 shadow-lg"
          : "border-gray-200 hover:border-gray-300 hover:shadow-md"
      }`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Most Popular
          </div>
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{price}</div>
        </div>
      </div>

      <ul className="space-y-2 mb-4">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <div
        className={`w-4 h-4 rounded-full border-2 mx-auto ${
          selected
            ? "bg-primary border-primary"
            : "border-gray-300"
        }`}
      >
        {selected && (
          <motion.div
            className="w-2 h-2 bg-white rounded-full m-0.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </div>
    </motion.div>
  );
}