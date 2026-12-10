import type { SystemType } from "@/lib/calculator-types";

/**
 * Illustrative planning assumptions. They are editable in the calculator
 * and are not measured Kanpur generation data or a price quotation.
 */
export const assumptions = {
  tariffPerUnit: 7.5,
  unitsPerKwPerDay: 4,
  roofSqftPerKw: 90,
  roofSqftPerKwMin: 80,
  roofSqftPerKwMax: 100,
  selfConsumptionResidential: 0.7,
  selfConsumptionCommercial: 0.85,
  exportRatePerUnit: 3,
  maintenanceRate: 0.01,
  offGridLoss: 0.12,
  hybridLoss: 0.05,
  horizonYears: 25,
  /** Illustrative equipment planning rates. Battery cost is not included. */
  illustrativeCostPerKw: {
    "on-grid": 50000,
    hybrid: 70000,
    "off-grid": 65000,
  } as Record<SystemType, number>,
};

export type Assumptions = typeof assumptions;
