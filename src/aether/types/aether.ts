export type ModuleCategoryId =
  | 'airframe'
  | 'wings'
  | 'tail'
  | 'landing'
  | 'solar'
  | 'battery'
  | 'electronics'
  | 'payload'
  | 'thermal';

export type ConfidenceLevel = 'sourced' | 'estimated' | 'conceptual' | 'illustrative';

export type MaterialCategoryId =
  | 'engineering-plastics'
  | 'recycled-polymers'
  | 'reinforced-polymers'
  | 'composites'
  | 'aluminium-alloys';

export interface MaterialRecord {
  id: string;
  name: string;
  category: MaterialCategoryId;
  categoryLabel: string;
  densityKgM3: number;
  elasticModulusGpa: number;
  strengthMpa: number;
  strengthType: 'Yield' | 'Ultimate Tensile';
  maxServiceTempC: number;
  relativeCostUsdPerKg: number;
  sustainabilityScore: number; // 0..100 illustrative relative circularity index
  sustainabilityNote: string;
  valueBasis: 'sourced-typical' | 'estimated-range' | 'conceptual-index';
  sourceCitation: string;
  colorHex: number;
}

export interface ModuleEngineeringProps {
  /** Nominal steady conceptual electrical draw in watts (non-propulsive avionics/payload/thermal load). */
  powerDrawW?: number;
  /** Conceptual solar capture surface factor (m² equivalent, illustrative only). */
  solarAreaM2?: number;
  /** Typical photovoltaic conversion efficiency fraction (0..1). */
  solarEfficiency?: number;
  /** Nominal conceptual battery energy storage capacity (Wh). */
  batteryCapacityWh?: number;
  /** Illustrative nominal pack specific energy (Wh/kg) for educational benchmarking. */
  specificEnergyWhKg?: number;
  /** Effective thermal resistance improvement or passive dissipation rating (K/W). */
  thermalResistanceKW?: number;
  /** Relative structural stiffness contribution index (dimensionless, 1–10). */
  stiffnessIndex?: number;
  /** Illustrative drag penalty modifier (dimensionless educational C_D0 delta). */
  dragIndexDelta?: number;
  /** Nominal aspect-ratio category descriptor (dimensionless, NO build-ready dimensions!). */
  aspectRatioConcept?: number;
  /** Enclosure ingress protection or shielding note (conceptual). */
  enclosureClass?: string;
}

export interface AircraftModule {
  id: string;
  code: string;
  name: string;
  shortName: string;
  slot: ModuleCategoryId;
  description: string;
  materialId: string;
  /** Conceptual estimated unit cost in USD (educational reference only). */
  estimatedCostUsd: number;
  /** Conceptual estimated mass in kg (educational reference only — NOT build spec). */
  estimatedMassKg: number;
  /** Distinguishes geometry variant inside the Three.js CAD viewport. */
  geometryVariant: string;
  /** If true, multiple instances may be added (e.g. extra solar strips, battery packs, payload pods). */
  multiAllowed: boolean;
  /** If true, represents an unvalidated/placeholder value requiring user review. */
  missingDataFlag?: string;
  engineeringProps: ModuleEngineeringProps;
  dataSource: string;
  confidence: ConfidenceLevel;
}

export interface EnergySimParams {
  /** Clear-sky peak solar irradiance (W/m²), e.g., 1000 W/m² AM1.5 standard reference. */
  peakIrradianceWm2: number;
  /** Atmospheric cloud/haze transmittance factor (0.1..1.0). */
  cloudTransmittance: number;
  /** Peak sun daylight duration (hours, 4..16). */
  daylightHours: number;
  /** Solar incidence cosine angle factor (0..90 deg tilt offset). */
  incidenceAngleDeg: number;
  /** MPPT charge-controller conversion efficiency (0.5..0.99). */
  mpptEfficiency: number;
  /** System DC-DC / distribution efficiency (0.5..0.99). */
  systemEfficiency: number;
  /** Additional baseline conceptual electrical load (W) outside module list. */
  auxiliaryLoadW: number;
  /** Ambient air temperature (°C) for lumped thermal node model. */
  ambientTempC: number;
  /** Starting battery State of Charge (0..100%). */
  initialSocPct: number;
  /** Conceptual lift coefficient C_L for educational polar curve. */
  targetLiftCoeff: number;
  /** Oswald efficiency factor e (dimensionless, 0.5..0.98). */
  oswaldFactor: number;
}

export interface HourlyEnergyPoint {
  hour: number;
  solarW: number;
  demandW: number;
  netW: number;
  socPct: number;
  tempC: number;
}

export interface EnergyPhysicsResult {
  hourly: HourlyEnergyPoint[];
  dailySolarWh: number;
  dailyDemandWh: number;
  netDailyWh: number;
  minSocPct: number;
  endSocPct: number;
  peakTempC: number;
  equilibriumLossW: number;
  energyStatus: 'surplus' | 'marginal' | 'deficit' | 'no-battery';
  effectiveAspectRatio: number;
  conceptualCd0: number;
  conceptualCd: number;
  liftToDragRatio: number;
  maxLiftToDragRatio: number;
  specificEnergyAvgWhKg: number;
}

export interface DesignEvaluation {
  moduleCount: number;
  selectedModules: AircraftModule[];
  totalCostUsd: number;
  totalMassKg: number;
  estimatedMaterialShareUsd: number;
  categoryBreakdown: {
    slot: ModuleCategoryId;
    label: string;
    costUsd: number;
    massKg: number;
    count: number;
  }[];
  materialBreakdown: {
    materialId: string;
    name: string;
    categoryLabel: string;
    massKg: number;
    costShareUsd: number;
    sustainabilityScore: number;
  }[];
  missingSlots: ModuleCategoryId[];
  missingDataWarnings: string[];
  feasibilityWarnings: string[];
  feasibilityScore: number; // 0..100 educational completeness & balance indicator
  totalPowerDrawW: number;
  totalSolarAreaM2: number;
  weightedSolarEff: number;
  totalBatteryWh: number;
  totalBatteryMassKg: number;
  effectiveThermalResistanceKW: number;
  weightedSustainability: number;
  confidenceCounts: Record<ConfidenceLevel, number>;
}

export interface DesignPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  moduleIds: string[];
  isCustom?: boolean;
  createdByUser?: boolean;
}

export type AppViewMode = 'studio' | 'materials' | 'energy' | 'dashboard';
