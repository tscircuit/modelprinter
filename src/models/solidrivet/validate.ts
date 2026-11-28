import type { z } from "zod"

export interface SolidRivetShape {
  spec: "custom" | "din660"
  shankDiameter: number
  shankLength: number
  headStyle: "round" | "flat" | "countersunk" | "pan"
  headOuterDiameter: number
  headHeight: number
  tailStyle: "flat" | "chamfered"
  installedState: "unset" | "peened"
}

export function validateSolidRivetProps(
  p: SolidRivetShape,
  ctx: z.RefinementCtx,
): void {
  if (p.headOuterDiameter <= p.shankDiameter + 0.4) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Solid rivet head outer diameter must exceed shank diameter",
    })
  }
}
