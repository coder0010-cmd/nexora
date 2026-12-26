import type {
  DesignEvaluation,
  EnergyPhysicsResult,
  EnergySimParams,
  HourlyEnergyPoint,
} from '../types/aether';

export const DEFAULT_ENERGY_PARAMS: EnergySimParams = {
  peakIrradianceWm2: 950,
  cloudTransmittance: 0.86,
  daylightHours: 11.5,
  incidenceAngleDeg: 18,
  mpptEfficiency: 0.94,
  systemEfficiency: 0.88,
  auxiliaryLoadW: 4.0,
  ambientTempC: 24,
  initialSocPct: 68,
  targetLiftCoeff: 0.62,
  oswaldFactor: 0.82,
};

/**
 * Pure Educational Solar–Battery–Thermal–Aerodynamic Physics Engine
 * -------------------------------------------------------------------
 * Models conceptual 24-hour energy balance, lumped thermal equilibrium,
 * and dimensionless parabolic drag polar ONLY.
 *
 * IMPORTANT: Non-propulsive educational subsystem model.
 * Does NOT size propulsion, predict actual range/endurance, or validate flight.
 */
export function runEnergyPhysics(
  evaluation: DesignEvaluation,
  params: EnergySimParams
): EnergyPhysicsResult {
  const sunrise = 12 - params.daylightHours / 2;
  const sunset = 12 + params.daylightHours / 2;
  const cosIncidence = Math.max(0.05, Math.cos((params.incidenceAngleDeg * Math.PI) / 180));

  const busLoadW = (evaluation.totalPowerDrawW + params.auxiliaryLoadW) / params.systemEfficiency;
  const capWh = evaluation.totalBatteryWh;
  const chargeEff = 0.94; // typical lithium round-trip split sqrt(0.88)

  let storedWh = capWh > 0 ? capWh * (params.initialSocPct / 100) : 0;
  let dailySolarWh = 0;
  let dailyDemandWh = 0;
  let minSocPct = capWh > 0 ? params.initialSocPct : 0;
  let peakTempC = params.ambientTempC;
  let equilibriumLossW = 0;

  const hourly: HourlyEnergyPoint[] = [];

  for (let hour = 0; hour < 24; hour++) {
    // Evaluate midpoint solar elevation for 1-hour Euler integration
    const tMid = hour + 0.5;
    let sinElev = 0;
    if (tMid > sunrise && tMid < sunset) {
      sinElev = Math.sin((Math.PI * (tMid - sunrise)) / params.daylightHours);
    }

    const effectiveIrrWm2 = params.peakIrradianceWm2 * sinElev * params.cloudTransmittance;
    const solarW =
      effectiveIrrWm2 *
      evaluation.totalSolarAreaM2 *
      cosIncidence *
      evaluation.weightedSolarEff *
      params.mpptEfficiency;

    const netW = solarW - busLoadW;
    dailySolarWh += solarW;
    dailyDemandWh += busLoadW;

    if (capWh > 0) {
      if (netW >= 0) {
        storedWh = Math.min(capWh, storedWh + netW * chargeEff);
      } else {
        storedWh = Math.max(0, storedWh + netW / chargeEff);
      }
    }

    const socPct = capWh > 0 ? (storedWh / capWh) * 100 : 0;
    if (socPct < minSocPct) minSocPct = socPct;

    // Lumped thermal node: T_eq = T_amb + P_loss * R_th_eff
    // Losses = MPPT conversion loss + DC distribution loss + battery joule loss + bay heat fraction
    const mpptLossW = solarW > 0 ? solarW * (1 / params.mpptEfficiency - 1) : 0;
    const distLossW = busLoadW * (1 - params.systemEfficiency);
    const battLossW = Math.abs(netW) * (netW >= 0 ? 0.045 : 0.06);
    const payloadDissipationW = 0.25 * (evaluation.totalPowerDrawW + params.auxiliaryLoadW);
    const totalLossW = mpptLossW + distLossW + battLossW + payloadDissipationW;

    if (totalLossW > equilibriumLossW) equilibriumLossW = totalLossW;
    const tempC = params.ambientTempC + totalLossW * evaluation.effectiveThermalResistanceKW;
    if (tempC > peakTempC) peakTempC = tempC;

    hourly.push({
      hour,
      solarW: round1(solarW),
      demandW: round1(busLoadW),
      netW: round1(netW),
      socPct: round1(socPct),
      tempC: round1(tempC),
    });
  }

  const endSocPct = capWh > 0 ? hourly[hourly.length - 1].socPct : 0;
  const netDailyWh = dailySolarWh - dailyDemandWh;

  let energyStatus: EnergyPhysicsResult['energyStatus'] = 'deficit';
  if (capWh <= 0) {
    energyStatus = 'no-battery';
  } else if (netDailyWh >= 0 && minSocPct >= 22) {
    energyStatus = 'surplus';
  } else if (netDailyWh >= -busLoadW * 2.5 && minSocPct >= 10) {
    energyStatus = 'marginal';
  } else {
    energyStatus = 'deficit';
  }

  // Dimensionless conceptual aerodynamic drag polar (zero physical aircraft dimensions!)
  const wing = evaluation.selectedModules.find((m) => m.slot === 'wings');
  const effectiveAspectRatio = wing?.engineeringProps.aspectRatioConcept ?? 8.0;

  let dragDeltaSum = 0;
  for (const mod of evaluation.selectedModules) {
    dragDeltaSum += mod.engineeringProps.dragIndexDelta ?? 0;
  }
  // Baseline educational zero-lift parasitic drag coefficient C_D0 (illustrative conceptual ref)
  const conceptualCd0 = Math.max(0.015, Math.min(0.065, 0.022 + dragDeltaSum));
  const inducedK = 1 / (Math.PI * effectiveAspectRatio * Math.max(0.4, params.oswaldFactor));
  const conceptualCd = conceptualCd0 + inducedK * params.targetLiftCoeff * params.targetLiftCoeff;
  const liftToDragRatio = params.targetLiftCoeff / conceptualCd;
  const maxLiftToDragRatio = 0.5 * Math.sqrt(1 / (conceptualCd0 * inducedK));

  const specificEnergyAvgWhKg =
    evaluation.totalBatteryMassKg > 0
      ? evaluation.totalBatteryWh / evaluation.totalBatteryMassKg
      : 0;

  return {
    hourly,
    dailySolarWh: round1(dailySolarWh),
    dailyDemandWh: round1(dailyDemandWh),
    netDailyWh: round1(netDailyWh),
    minSocPct: round1(minSocPct),
    endSocPct: round1(endSocPct),
    peakTempC: round1(peakTempC),
    equilibriumLossW: round1(equilibriumLossW),
    energyStatus,
    effectiveAspectRatio: round1(effectiveAspectRatio),
    conceptualCd0: round4(conceptualCd0),
    conceptualCd: round4(conceptualCd),
    liftToDragRatio: round1(liftToDragRatio),
    maxLiftToDragRatio: round1(maxLiftToDragRatio),
    specificEnergyAvgWhKg: round1(specificEnergyAvgWhKg),
  };
}

/** Generate points for the dimensionless drag-polar / L-to-D curve SVG plot. */
export function computePolarCurve(
  conceptualCd0: number,
  aspectRatio: number,
  oswaldFactor: number
): { cl: number; cd: number; ld: number }[] {
  const k = 1 / (Math.PI * Math.max(1, aspectRatio) * Math.max(0.4, oswaldFactor));
  const pts: { cl: number; cd: number; ld: number }[] = [];
  for (let i = 1; i <= 28; i++) {
    const cl = i * 0.05; // 0.05 .. 1.40
    const cd = conceptualCd0 + k * cl * cl;
    pts.push({ cl: round2(cl), cd: round4(cd), ld: round1(cl / cd) });
  }
  return pts;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
