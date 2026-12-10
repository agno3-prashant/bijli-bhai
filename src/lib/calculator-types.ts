export type SystemType = "on-grid" | "hybrid" | "off-grid";
export type PropertyType = "residential" | "commercial";

export interface CalculatorInput {
  monthlyBill: number;
  monthlyUnits: number | null;
  tariffPerUnit: number;
  city: string;
  roofSqft: number;
  propertyType: PropertyType;
  systemType: SystemType;
  batteryBackup: boolean;
  selfConsumption: number;
  exportRatePerUnit: number;
  installationCost: number | null;
  subsidyAmount: number;
  maintenanceRate: number;
  unitsPerKwPerDay: number;
  roofSqftPerKw: number;
  capacityOverride?: number | null;
}

export interface CalculatorResult {
  ok: boolean;
  monthlyUnits: number;
  suggestedKw: number;
  sizedKw: number;
  roofLimited: boolean;
  roofTooSmall: boolean;
  monthlyGeneration: number;
  annualGeneration: number;
  effectiveMonthlyGeneration: number;
  roofSqftMin: number;
  roofSqftTypical: number;
  roofSqftMax: number;
  selfUnits: number;
  exportUnits: number;
  monthlySavings: number;
  annualSavings: number;
  grossSystemCost: number;
  costIsIllustrative: boolean;
  subsidyApplied: number;
  subsidyCapped: boolean;
  netCost: number;
  annualMaintenance: number;
  paybackYears: number | null;
  grossSavingsHorizon: number;
  netPositionHorizon: number;
  horizonYears: number;
  remainingBill: number;
  extraCredit: number;
  lossApplied: number;
}
