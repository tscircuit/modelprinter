import type { z } from "zod"

export interface RollerSprocketShape {
  teeth: number
  chainPitch: number
  boreDiameter: number
  toothWorkingWidth: number
  toothProfile: "rollerpocket" | "iso606" | "ansi"
  rollerDiameter: number
  tipOuterDiameter: number
  rootDiameter: number
  strands: number
  mountStyle: "keyway" | "plain" | "taperlock"
  keywayWidth: number
}

export function validateRollerSprocketProps(
  p: RollerSprocketShape,
  ctx: z.RefinementCtx,
): void {
  if (p.rootDiameter >= p.tipOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["rootDiameter"],
      message:
        "Sprocket root diameter must remain smaller than tooth tip diameter",
    })
  }
  if (p.boreDiameter + p.keywayWidth >= p.rootDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Keyed shaft bore intersects roller pocket root circle",
    })
  }
}
