import type { z } from "zod"

export interface VBeltSheaveShape {
  outerDiameter: number
  boreDiameter: number
  rimWidth: number
  grooveTopWidth: number
  beltProfile: "customv" | "spa" | "spb" | "3v"
  grooveAngle: number
  grooveDepth: number
  mountStyle: "keyway" | "plain" | "taperlock"
  keywayWidth: number
}

export function validateVBeltSheaveProps(
  p: VBeltSheaveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.grooveTopWidth >= p.rimWidth - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveTopWidth"],
      message: "V-groove top opening breaks through sheave side flanges",
    })
  }
  if (
    p.outerDiameter - 2 * p.grooveDepth <=
    p.boreDiameter + p.keywayWidth + 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message: "V-belt groove root intersects keyed hub bore",
    })
  }
}
