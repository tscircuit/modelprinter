import type { z } from "zod"

export interface InlineWaterFilterShape {
  hoseInnerDiameter: number
  canisterOuterDiameter: number
  overallLength: number
  ends: ["barb" | "pushfit", "barb" | "pushfit"]
  housingConstruction: "weldedcaps" | "threadedbowl" | "molded"
  elementTopology: "radialcartridge" | " axialdisc" | "radialscreen" | "pleated"
  barbOuterDiameter: number
  endCapLength: number
}

export function validateInlineWaterFilterProps(
  p: InlineWaterFilterShape,
  ctx: z.RefinementCtx,
): void {
  if (p.canisterOuterDiameter <= p.barbOuterDiameter + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["canisterOuterDiameter"],
      message: "Filter canister diameter must exceed hose barb port diameter",
    })
  }
  if (2 * p.endCapLength >= p.overallLength - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["endCapLength"],
      message: "End caps leave insufficient filter cartridge barrel length",
    })
  }
}
