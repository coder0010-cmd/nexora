import { CATEGORY_MAP, MODULE_CATEGORIES, getModule } from '../data/modules';
import { getMaterial } from '../data/materials';
import type {
  AircraftModule,
  ConfidenceLevel,
  DesignEvaluation,
  ModuleCategoryId,
} from '../types/aether';

/**
 * Pure Live Cost, Mass, Material & Feasibility Engine
 * -------------------------------------------------------------------
 * Zero hardcoded totals: every KPI, chart series, material expenditure,
 * missing-data flag, and feasibility check is derived live from the
 * selected module ID list and the material database.
 */
export function evaluateConfiguration(moduleIds: string[]): DesignEvaluation {
  const selectedModules: AircraftModule[] = [];
  for (const id of moduleIds) {
    const mod = getModule(id);
    if (mod) selectedModules.push(mod);
  }

  let totalCostUsd = 0;
  let totalMassKg = 0;
  let estimatedMaterialShareUsd = 0;
  let totalPowerDrawW = 0;
  let totalSolarAreaM2 = 0;
  let weightedSolarEffNumerator = 0;
  let totalBatteryWh = 0;
  let totalBatteryMassKg = 0;
  let weightedSustainabilityNum = 0;

  // Parallel inverse thermal resistances (1 / R_eff = Σ 1/R_i) bounded to realistic passive envelope
  let thermalConductanceWK = 0.75; // baseline natural fuselage surface convection (W/K)

  const catAgg = new Map<ModuleCategoryId, { costUsd: number; massKg: number; count: number }>();
  for (const cat of MODULE_CATEGORIES) {
    catAgg.set(cat.id, { costUsd: 0, massKg: 0, count: 0 });
  }

  const matAgg = new Map<
    string,
    {
      materialId: string;
      name: string;
      categoryLabel: string;
      massKg: number;
      costShareUsd: number;
      sustainabilityScore: number;
    }
  >();

  const confidenceCounts: Record<ConfidenceLevel, number> = {
    sourced: 0,
    estimated: 0,
    conceptual: 0,
    illustrative: 0,
  };

  const missingDataWarnings: string[] = [];

  for (const mod of selectedModules) {
    totalCostUsd += mod.estimatedCostUsd;
    totalMassKg += mod.estimatedMassKg;
    confidenceCounts[mod.confidence] += 1;

    if (mod.missingDataFlag) {
      missingDataWarnings.push(`${mod.code} (${mod.shortName}): ${mod.missingDataFlag}`);
    }

    const cat = catAgg.get(mod.slot);
    if (cat) {
      cat.costUsd += mod.estimatedCostUsd;
      cat.massKg += mod.estimatedMassKg;
      cat.count += 1;
    }

    const mat = getMaterial(mod.materialId);
    if (mat) {
      const matCostEst = mod.estimatedMassKg * mat.relativeCostUsdPerKg;
      estimatedMaterialShareUsd += matCostEst;
      weightedSustainabilityNum += mat.sustainabilityScore * mod.estimatedMassKg;

      const existing = matAgg.get(mat.id);
      if (existing) {
        existing.massKg += mod.estimatedMassKg;
        existing.costShareUsd += matCostEst;
      } else {
        matAgg.set(mat.id, {
          materialId: mat.id,
          name: mat.name,
          categoryLabel: mat.categoryLabel,
          massKg: mod.estimatedMassKg,
          costShareUsd: matCostEst,
          sustainabilityScore: mat.sustainabilityScore,
        });
      }
    }

    const ep = mod.engineeringProps;
    if (ep.powerDrawW) totalPowerDrawW += ep.powerDrawW;
    if (ep.solarAreaM2 && ep.solarEfficiency) {
      totalSolarAreaM2 += ep.solarAreaM2;
      weightedSolarEffNumerator += ep.solarAreaM2 * ep.solarEfficiency;
    }
    if (ep.batteryCapacityWh) {
      totalBatteryWh += ep.batteryCapacityWh;
      totalBatteryMassKg += mod.estimatedMassKg;
    }
    if (ep.thermalResistanceKW && ep.thermalResistanceKW > 0) {
      thermalConductanceWK += 1 / ep.thermalResistanceKW;
    }
  }

  const weightedSolarEff = totalSolarAreaM2 > 0 ? weightedSolarEffNumerator / totalSolarAreaM2 : 0;
  const effectiveThermalResistanceKW = Math.max(0.14, 1 / thermalConductanceWK);
  const weightedSustainability = totalMassKg > 0 ? weightedSustainabilityNum / totalMassKg : 0;

  const categoryBreakdown = MODULE_CATEGORIES.map((c) => {
    const agg = catAgg.get(c.id)!;
    return {
      slot: c.id,
      label: c.label,
      costUsd: agg.costUsd,
      massKg: agg.massKg,
      count: agg.count,
    };
  });

  const materialBreakdown = Array.from(matAgg.values()).sort((a, b) => b.massKg - a.massKg);

  const missingSlots = MODULE_CATEGORIES.filter(
    (c) => c.required && (catAgg.get(c.id)?.count ?? 0) === 0
  ).map((c) => c.id);

  // Educational Feasibility & Completeness Checks (NOT airworthiness certification!)
  const feasibilityWarnings: string[] = [];
  let score = 100;

  for (const slot of missingSlots) {
    const label = CATEGORY_MAP.get(slot)?.label ?? slot;
    feasibilityWarnings.push(`Missing core architectural slot: ${label}.`);
    score -= 18;
  }

  const hasSolar = (catAgg.get('solar')?.count ?? 0) > 0;
  const hasBattery = (catAgg.get('battery')?.count ?? 0) > 0;
  const hasThermal = (catAgg.get('thermal')?.count ?? 0) > 0;
  const hasLanding = (catAgg.get('landing')?.count ?? 0) > 0;

  if (!hasBattery && totalPowerDrawW > 0) {
    feasibilityWarnings.push(
      'Active electrical draw present with no battery module; zero night/cloud buffer.'
    );
    score -= 14;
  }
  if (!hasSolar && hasBattery) {
    feasibilityWarnings.push(
      'Battery storage installed without solar modules; energy balance is discharge-only.'
    );
    score -= 8;
  }
  if (!hasThermal && (totalPowerDrawW >= 12 || totalBatteryWh >= 500)) {
    feasibilityWarnings.push(
      'No dedicated thermal management module for higher conceptual electrical/pack load.'
    );
    score -= 10;
  }
  if (!hasLanding) {
    feasibilityWarnings.push(
      'No landing system selected (optional in simulator, noted for assembly completeness).'
    );
    score -= 4;
  }
  if (totalMassKg > 11.5) {
    feasibilityWarnings.push(
      `Elevated conceptual component mass (${totalMassKg.toFixed(2)} kg) — review material tradeoffs.`
    );
    score -= 6;
  }
  if (missingDataWarnings.length > 0) {
    feasibilityWarnings.push(
      `${missingDataWarnings.length} selected module(s) carry unvalidated/placeholder data flags.`
    );
    score -= Math.min(10, missingDataWarnings.length * 4);
  }

  const unvalidatedShare =
    selectedModules.length > 0
      ? (confidenceCounts.conceptual + confidenceCounts.illustrative) / selectedModules.length
      : 1;
  if (unvalidatedShare > 0.65 && selectedModules.length > 0) {
    feasibilityWarnings.push(
      'Over 65% of selected entries are conceptual/illustrative estimates rather than sourced typicals.'
    );
    score -= 4;
  }

  return {
    moduleCount: selectedModules.length,
    selectedModules,
    totalCostUsd: round2(totalCostUsd),
    totalMassKg: round2(totalMassKg),
    estimatedMaterialShareUsd: round2(estimatedMaterialShareUsd),
    categoryBreakdown,
    materialBreakdown,
    missingSlots,
    missingDataWarnings,
    feasibilityWarnings,
    feasibilityScore: Math.max(0, Math.min(100, Math.round(score))),
    totalPowerDrawW: round2(totalPowerDrawW),
    totalSolarAreaM2: round2(totalSolarAreaM2),
    weightedSolarEff,
    totalBatteryWh: round2(totalBatteryWh),
    totalBatteryMassKg: round2(totalBatteryMassKg),
    effectiveThermalResistanceKW: round2(effectiveThermalResistanceKW),
    weightedSustainability: Math.round(weightedSustainability),
    confidenceCounts,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
