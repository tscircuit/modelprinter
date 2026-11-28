import type { z } from "zod"

export interface DieHolderBlockShape {
  width: number
  height: number
  length: number
  dieSeatDiameter: number
  dieSeatDepth: number
  backBoreDiameter: number
  retainers: number
  retainerThread: number
  driveKeyWidth: number
  driveKeyDepth: number
  mounts: number
  mountHoleDiameter: number
  mountPitchX: number
  mountPitchY: number
}

export function validateDieHolderBlockProps(
  p: DieHolderBlockShape,
  ctx: z.RefinementCtx,
): void {
  if (p.backBoreDiameter >= p.dieSeatDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["backBoreDiameter"],
      message: "Clearance backbore eliminates die seat axial thrust shoulder",
    })
  }
  if (
    p.dieSeatDiameter + 2 * p.driveKeyDepth >=
    Math.min(p.width, p.height) - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["dieSeatDiameter"],
      message: "Die seat counterbore breaches holder block exterior",
    })
  }
  if (p.mountPitchX + p.mountHoleDiameter >= p.length - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Longitudinal bolt pitch overhangs die holder length",
    })
  }
}
