import type { z } from "zod"

export interface ShellMillArborShape {
  shankDiameter: number
  shankLength: number
  length: number
  pilotDiameter: number
  pilotLength: number
  flangeDiameter: number
  flangeThickness: number
  keys: number
  keyWidth: number
  keyHeight: number
  keyLength: number
  retainingThreadDiameter: number
}

export function validateShellMillArborProps(
  p: ShellMillArborShape,
  ctx: z.RefinementCtx,
): void {
  if (p.pilotDiameter >= p.flangeDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pilotDiameter"],
      message:
        "Cutter pilot diameter leaves insufficient drive flange shoulder",
    })
  }
  if (p.retainingThreadDiameter >= p.pilotDiameter - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["retainingThreadDiameter"],
      message: "Cutter retaining bolt thread breaks through pilot wall",
    })
  }
  if (p.shankLength + p.flangeThickness + p.pilotLength > p.length) {
    ctx.addIssue({
      code: "custom",
      path: ["length"],
      message: "Shank, flange, and pilot lengths exceed overall arbor length",
    })
  }
}
