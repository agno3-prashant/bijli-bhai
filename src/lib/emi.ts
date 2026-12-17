export interface EmiInput {
  systemCost: number;
  downPayment: number;
  annualInterestPercent: number;
  tenureMonths: number;
}

export interface EmiResult {
  principal: number;
  emi: number;
  totalInterest: number;
  totalRepayment: number;
}

export function calculateEmi(input: EmiInput): EmiResult {
  const principal = Math.max(0, input.systemCost - input.downPayment);
  const months = Math.max(1, Math.round(input.tenureMonths));
  const monthlyRate = Math.max(0, input.annualInterestPercent) / 100 / 12;
  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  const totalRepayment = emi * months;
  return {
    principal,
    emi,
    totalInterest: Math.max(0, totalRepayment - principal),
    totalRepayment,
  };
}
