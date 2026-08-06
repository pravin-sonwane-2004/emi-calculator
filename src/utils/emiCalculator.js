/**
 * EMI Calculator Utility Functions
 * Contains all the mathematical calculations and formatting helpers
 */

/**
 * Format a number as Indian Rupees using Intl.NumberFormat
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string
 */
export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format a number with Indian number system (lakhs, crores)
 * @param {number} num - The number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(num);
};

/**
 * Calculate EMI using the standard formula:
 * EMI = (P × R × (1 + R)^N) / ((1 + R)^N - 1)
 *
 * @param {number} principal - Principal loan amount (P)
 * @param {number} annualRate - Annual interest rate in percentage
 * @param {number} tenure - Loan tenure
 * @param {string} tenureType - 'months' or 'years'
 * @returns {Object} Object containing EMI, total payment, total interest, and monthly rate
 */
export const calculateEMI = (principal, annualRate, tenure, tenureType) => {
  // Convert annual rate to monthly rate: R = Annual Rate / (12 × 100)
  const monthlyRate = annualRate / (12 * 100);

  // Convert tenure to months: N = Years × 12 or N = Months
  const numberOfMonths = tenureType === 'years' ? tenure * 12 : tenure;

  // Handle edge case: if rate is 0, EMI is simply principal / months
  let emi;
  if (monthlyRate === 0) {
    emi = principal / numberOfMonths;
  } else {
    // EMI = (P × R × (1 + R)^N) / ((1 + R)^N - 1)
    const factor = Math.pow(1 + monthlyRate, numberOfMonths);
    emi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = emi * numberOfMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalPayment,
    totalInterest,
    monthlyRate,
    numberOfMonths,
  };
};

/**
 * Generate amortization schedule for the loan
 * @param {number} principal - Principal loan amount
 * @param {number} annualRate - Annual interest rate in percentage
 * @param {number} tenure - Loan tenure
 * @param {string} tenureType - 'months' or 'years'
 * @returns {Array} Array of monthly breakdown objects
 */
export const generateAmortizationSchedule = (principal, annualRate, tenure, tenureType) => {
  const { emi, monthlyRate, numberOfMonths } = calculateEMI(
    principal,
    annualRate,
    tenure,
    tenureType
  );

  const schedule = [];
  let balance = principal;

  for (let month = 1; month <= numberOfMonths; month++) {
    const openingBalance = balance;
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;
    balance = Math.max(0, balance - principalPaid);

    schedule.push({
      month,
      openingBalance,
      interest,
      principalPaid,
      closingBalance: balance,
    });
  }

  return schedule;
};

/**
 * Calculate savings comparison when reducing tenure
 * @param {number} principal - Principal loan amount
 * @param {number} annualRate - Annual interest rate
 * @param {number} currentTenure - Current tenure value
 * @param {string} tenureType - 'months' or 'years'
 * @param {number} reducedTenure - Reduced tenure value
 * @returns {Object} Savings information
 */
export const calculateTenureSavings = (
  principal,
  annualRate,
  currentTenure,
  tenureType,
  reducedTenure
) => {
  const current = calculateEMI(principal, annualRate, currentTenure, tenureType);
  const reduced = calculateEMI(principal, annualRate, reducedTenure, tenureType);

  return {
    currentEMI: current.emi,
    reducedEMI: reduced.emi,
    currentTotalInterest: current.totalInterest,
    reducedTotalInterest: reduced.totalInterest,
    savings: current.totalInterest - reduced.totalInterest,
    monthlyEMIDifference: current.emi - reduced.emi,
  };
};

/**
 * Validate loan inputs
 * @param {Object} inputs - Loan input values
 * @returns {Object} Object containing validation errors
 */
export const validateInputs = (inputs) => {
  const errors = {};

  // Loan amount validation
  if (!inputs.loanAmount || inputs.loanAmount <= 0) {
    errors.loanAmount = 'Loan amount must be greater than 0';
  }

  // Interest rate validation
  if (inputs.interestRate === '' || inputs.interestRate === null) {
    errors.interestRate = 'Interest rate is required';
  } else if (inputs.interestRate < 0) {
    errors.interestRate = 'Interest rate cannot be negative';
  }

  // Tenure validation
  if (!inputs.tenure || inputs.tenure <= 0) {
    errors.tenure = 'Tenure must be greater than 0';
  }

  return errors;
};