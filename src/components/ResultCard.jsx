import { motion } from 'framer-motion';
import { FaRupeeSign, FaPercent, FaWallet } from 'react-icons/fa';
import { formatINR } from '../utils/emiCalculator';

/**
 * Result card component to display EMI calculation results
 * @param {Object} props
 * @param {Object} props.results - Calculation results object
 * @param {boolean} props.isLoading - Loading state
 */
const ResultCard = ({ results, isLoading }) => {
  // Card data configuration
  const cards = [
    {
      title: 'Monthly EMI',
      value: results?.emi,
      icon: FaRupeeSign,
      color: 'from-blue-600 to-indigo-600',
      iconBg: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
    },
    {
      title: 'Total Interest',
      value: results?.totalInterest,
      icon: FaPercent,
      color: 'from-purple-600 to-pink-600',
      iconBg: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400',
    },
    {
      title: 'Total Payment',
      value: results?.totalPayment,
      icon: FaWallet,
      color: 'from-emerald-600 to-teal-600',
      iconBg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="card-shadow relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
          >
            {/* Gradient accent bar */}
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.color}`} />

            {/* Icon */}
            <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBg}`}>
              <Icon className="h-6 w-6" />
            </div>

            {/* Title */}
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {card.title}
            </p>

            {/* Value with loading animation */}
            <div className="mt-2 min-h-[2.5rem]">
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                  <span className="text-sm text-gray-400">Calculating...</span>
                </div>
              ) : (
                <motion.p
                  key={card.value}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl"
                >
                  {card.value !== undefined ? formatINR(card.value) : '—'}
                </motion.p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ResultCard;