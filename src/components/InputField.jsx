import { motion, AnimatePresence } from 'framer-motion';
import { FaExclamationCircle } from 'react-icons/fa';

/**
 * Reusable input field component with label, icon, error handling, and optional slider
 * @param {Object} props
 * @param {string} props.label - Field label
 * @param {string} props.name - Field name
 * @param {string|number} props.value - Current value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.type - Input type (text, number, etc.)
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.icon - React icon component
 * @param {string} props.error - Error message
 * @param {boolean} props.showSlider - Whether to show a slider input
 * @param {number} props.min - Minimum value for slider
 * @param {number} props.max - Maximum value for slider
 * @param {number} props.step - Step value for slider
 * @param {string} props.suffix - Suffix text (e.g., ₹, %)
 * @param {boolean} props.disabled - Disable the input
 */
const InputField = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  icon: Icon,
  error,
  showSlider = false,
  min,
  max,
  step,
  suffix,
  disabled = false,
}) => {
  return (
    <div className="space-y-2">
      {/* Label */}
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        {label}
      </label>

      {/* Input wrapper */}
      <div className="relative">
        {/* Icon */}
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Icon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          </div>
        )}

        {/* Input */}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:outline-none focus:ring-2 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 ${
            Icon ? 'pl-10' : ''
          } ${
            suffix ? 'pr-16' : ''
          } ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200 dark:border-red-500 dark:focus:ring-red-500/20'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200 dark:border-gray-700 dark:focus:border-blue-400 dark:focus:ring-blue-500/20'
          } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
        />

        {/* Suffix */}
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-sm font-medium text-gray-500 dark:text-gray-400">
            {suffix}
          </span>
        )}
      </div>

      {/* Slider */}
      {showSlider && (
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          className="mt-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-blue-600 dark:bg-gray-700"
          aria-label={`${label} slider`}
        />
      )}

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="flex items-center gap-1.5 text-sm text-red-500 dark:text-red-400"
          >
            <FaExclamationCircle className="h-4 w-4 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InputField;