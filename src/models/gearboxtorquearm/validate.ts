import type { z } from "zod"

export interface GearboxTorqueArmShape {
  boreDiameter: number
  hubOuterDiameter: number
  hubLength: number
  keywayWidth: number
  keywayDepth: number
  armOverallLength: number
  armWidth: number
  armThickness: number
  anchorEyeDiameter: number
  eyeCenterDistance: number
}

export function validateGearboxTorqueArmProps(
  p: GearboxTorqueArmShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter + 2 * p.keywayDepth >= p.hubOuterDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["keywayDepth"],
      message: "Keyway slot depth breaches reaction hub outer wall",
    })
  }
  if (p.anchorEyeDiameter >= p.armWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["anchorEyeDiameter"],
      message: "Distal tie-rod eye bore severs torque arm end boss",
    })
  }
}
