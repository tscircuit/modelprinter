import type { z } from "zod"

export interface RoundPneumaticCylinderShape {
  boreDiameter: number
  strokeLength: number
  barrelOuterDiameter: number
  cylinderAction: "double" | "single"
  pistonRodDiameter: number
  endCapConstruction: "threaded" | "crimped" | "welded"
  mountStyle: "rearreye" | "reareye" | "nosemount" | "foot"
  rearEyeHoleDiameter: number
  endCapLength: number
  portPipeSize: number
  ports: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
  portGender: "female" | "male"
  portLayout: "sideendcaps" | "axialrear"
}

export function validateRoundPneumaticCylinderProps(
  p: RoundPneumaticCylinderShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.barrelOuterDiameter - 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Cylinder bore exceeds tubular barrel outer diameter",
    })
  }
  if (p.pistonRodDiameter >= p.boreDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["pistonRodDiameter"],
      message: "Piston rod diameter leaves no annular return air area",
    })
  }
}
