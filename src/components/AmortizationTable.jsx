import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatINR } from '../utils/emiCalculator';

const ROWS_PER_PAGE = 12;

/**
 * Amortization table component with pagination
 * @param {Object} props
 * @param {Array} props.schedule - Amortization schedule data
 */
const AmortizationTable = ({ schedule }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to first page when schedule changes
  useEffect(() => {
    setCurrentPage(1);
  }, [schedule]);

  const totalPages = Math.ceil(schedule.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
  const currentRows = schedule.slice(startIndex, startIndex + ROWS_PER_PAGE);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card-shadow overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
    >
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Amortization Schedule
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Monthly payment breakdown
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50">
              <th className="px-6 py-3 font-semibold text-gray-700 dark:text-gray-300">Month</th>
              <th className="px-6 py-3 font-semibold text-gray-700 dark:text-gray-300">Opening Balance</th>
              <th className="px-6 py-3 font-semibold text-gray-700 dark:text-gray-300">Interest</th>
              <th className="px-6 py-3 font-semibold text-gray-700 dark:text-gray-300">Principal Paid</th>
              <th className="px-6 py-3 font-semibold text-gray-700 dark:text-gray-300">Closing Balance</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="wait">
              {currentRows.map((row) => (
                <motion.tr
                  key={row.month}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                >
                  <td className="px-6 py-3 font-medium text-gray-900 dark:text-white">
                    {row.month}
                  </td>
                  <td className="px-6 py-3 text-gray-600 dark:text-gray-400">
                    {formatINR(row.openingBalance)}
                  </td>
                  <td className="px-6 py-3 text-purple-600 dark:text-purple-400">
                    {formatINR(row.interest)}
                  </td>
                  <td className="px-6 py-3 text-blue-600 dark:text-blue-400">
                    {formatINR(row.principalPaid)}
                  </td>
                  <td className="px-6 py-3 text-gray-600 dark:text-gray-400">
                    {formatINR(row.closingBalance)}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {startIndex + 1}-{Math.min(startIndex + ROWS_PER_PAGE, schedule.length)} of{' '}
            {schedule.length} months
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition-all hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-label="Previous page"
            >
              <FaChevronLeft className="h-3 w-3" />
            </button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 text-gray-600 transition-all hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-label="Next page"
            >
              <FaChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AmortizationTable;