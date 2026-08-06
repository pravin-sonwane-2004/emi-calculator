import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { formatINR } from '../utils/emiCalculator';

/**
 * Pie chart component showing principal vs interest breakdown
 * @param {Object} props
 * @param {number} props.principal - Principal loan amount
 * @param {number} props.interest - Total interest amount
 */
const PieChart = ({ principal, interest }) => {
  // Chart data
  const data = [
    { name: 'Principal Amount', value: principal, color: '#3b82f6' },
    { name: 'Interest Amount', value: interest, color: '#8b5cf6' },
  ];

  // Custom tooltip component
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-700 dark:bg-gray-900">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {payload[0].name}
          </p>
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
            {formatINR(payload[0].value)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {((payload[0].value / (principal + interest)) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card-shadow rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
    >
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
        Loan Breakdown
      </h3>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
              label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
              )}
            />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-500/10">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Principal</p>
          <p className="mt-1 text-sm font-bold text-blue-700 dark:text-blue-300">
            {formatINR(principal)}
          </p>
        </div>
        <div className="rounded-xl bg-purple-50 p-3 dark:bg-purple-500/10">
          <p className="text-xs font-medium text-purple-600 dark:text-purple-400">Interest</p>
          <p className="mt-1 text-sm font-bold text-purple-700 dark:text-purple-300">
            {formatINR(interest)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default PieChart;