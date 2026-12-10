import { assumptions } from "@/config/assumptions";
import type { CalculatorInput, CalculatorResult } from "@/lib/calculator-types";

export type { CalculatorInput, CalculatorResult, PropertyType, SystemType } from "@/lib/calculator-types";

function empty(horizon: number): CalculatorResult {
  return {
    ok: false,
    monthlyUnits: 0,
    suggestedKw: 0,
    sizedKw: 0,
    roofLimited: false,
    roofTooSmall: false,
    monthlyGeneration: 0,
    annualGeneration: 0,
    effectiveMonthlyGeneration: 0,
    roofSqftMin: 0,
    roofSqftTypical: 0,
    roofSqftMax: 0,
    selfUnits: 0,
    exportUnits: 0,
    monthlySavings: 0,
    annualSavings: 0,
    grossSystemCost: 0,
    costIsIllustrative: true,
    subsidyApplied: 0,
    subsidyCapped: false,
    netCost: 0,
    annualMaintenance: 0,
    paybackYears: null,
    grossSavingsHorizon: 0,
    netPositionHorizon: 0,
    horizonYears: horizon,
    remainingBill: 0,
    extraCredit: 0,
    lossApplied: 0,
  };
}

function roundHalf(value: number) {
  return Math.round(value * 2) / 2;
}

function floorHalf(value: number) {
  return Math.floor(value * 2 + 1e-9) / 2;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function calculateSolar(input: CalculatorInput): CalculatorResult {
  const horizon = assumptions.horizonYears;
  const tariff = input.tariffPerUnit;
  const yieldPerKw = input.unitsPerKwPerDay;
  const sqftPerKw = input.roofSqftPerKw;
  const roof = input.roofSqft;

  if (!(tariff > 0) || !(yieldPerKw > 0) || !(sqftPerKw > 0) || !(roof > 0)) {
    return empty(horizon);
  }

  const monthlyUnits =
    input.monthlyUnits && input.monthlyUnits > 0
      ? input.monthlyUnits
      : input.monthlyBill > 0
        ? input.monthlyBill / tariff
        : 0;

  if (!(monthlyUnits > 0)) return empty(horizon);

  const ratioMin = assumptions.roofSqftPerKwMin / assumptions.roofSqftPerKw;
  const ratioMax = assumptions.roofSqftPerKwMax / assumptions.roofSqftPerKw;
  const sqftMinPerKw = sqftPerKw * ratioMin;
  const sqftMaxPerKw = sqftPerKw * ratioMax;

  const daily = monthlyUnits / 30;
  const rawKw = daily / yieldPerKw;
  const maxFit = roof / sqftPerKw;

  let suggested = roundHalf(Math.min(rawKw, maxFit));
  let roofLimited = rawKw > maxFit + 0.05;
  if (suggested > maxFit) suggested = floorHalf(maxFit);

  let roofTooSmall = false;
  if (suggested < 0.5) {
    if (maxFit >= 0.5 && rawKw >= 0.35) suggested = 0.5;
    else if (maxFit < 0.5) {
      suggested = Math.max(0.1, Math.round(maxFit * 10) / 10);
      roofTooSmall = true;
      roofLimited = true;
    } else {
      suggested = 0.5;
    }
  }

  let sizedKw = suggested;
  if (input.capacityOverride && input.capacityOverride > 0) {
    sizedKw = input.capacityOverride;
    if (sizedKw > maxFit + 0.05) roofLimited = true;
  }

  const loss =
    input.systemType === "off-grid"
      ? assumptions.offGridLoss
      : input.systemType === "hybrid"
        ? assumptions.hybridLoss
        : 0;

  const monthlyGeneration = sizedKw * yieldPerKw * 30;
  const effective = monthlyGeneration * (1 - loss);
  const selfRatio = clamp(input.selfConsumption, 0, 1);

  let selfUnits = effective * selfRatio;
  let exportUnits = effective - selfUnits;
  if (selfUnits > monthlyUnits) {
    exportUnits += selfUnits - monthlyUnits;
    selfUnits = monthlyUnits;
  }
  if (input.systemType === "off-grid") {
    selfUnits = Math.min(effective, monthlyUnits);
    exportUnits = 0;
  }

  const exportRate = input.systemType === "off-grid" ? 0 : Math.max(0, input.exportRatePerUnit);
  const monthlySavings = selfUnits * tariff + exportUnits * exportRate;
  const annualSavings = monthlySavings * 12;
  const annualGeneration = monthlyGeneration * 12;

  const illustrativeRate = assumptions.illustrativeCostPerKw[input.systemType];
  const costIsIllustrative = !(input.installationCost && input.installationCost > 0);
  const grossSystemCost = costIsIllustrative
    ? sizedKw * illustrativeRate
    : input.installationCost!;

  const requestedSubsidy = Math.max(0, input.subsidyAmount || 0);
  const subsidyApplied = Math.min(requestedSubsidy, grossSystemCost);
  const subsidyCapped = requestedSubsidy > grossSystemCost + 1;
  const netCost = Math.max(0, grossSystemCost - subsidyApplied);
  const maintenanceRate = clamp(input.maintenanceRate, 0, 0.25);
  const annualMaintenance = netCost * maintenanceRate;
  const netAnnual = annualSavings - annualMaintenance;
  const paybackYears =
    netCost <= 0 ? 0 : netAnnual > 100 ? Math.round((netCost / netAnnual) * 10) / 10 : null;

  const remainingBill = Math.max(0, input.monthlyBill - monthlySavings);
  const extraCredit = Math.max(0, monthlySavings - Math.max(input.monthlyBill, 0));

  return {
    ok: true,
    monthlyUnits,
    suggestedKw: suggested,
    sizedKw,
    roofLimited,
    roofTooSmall,
    monthlyGeneration,
    annualGeneration,
    effectiveMonthlyGeneration: effective,
    roofSqftMin: sizedKw * sqftMinPerKw,
    roofSqftTypical: sizedKw * sqftPerKw,
    roofSqftMax: sizedKw * sqftMaxPerKw,
    selfUnits,
    exportUnits,
    monthlySavings,
    annualSavings,
    grossSystemCost,
    costIsIllustrative,
    subsidyApplied,
    subsidyCapped,
    netCost,
    annualMaintenance,
    paybackYears,
    grossSavingsHorizon: annualSavings * horizon,
    netPositionHorizon: netAnnual * horizon - netCost,
    horizonYears: horizon,
    remainingBill,
    extraCredit,
    lossApplied: loss,
  };
}
