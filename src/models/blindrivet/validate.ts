import type { z } from "zod"

export interface BlindRivetShape {
  spec: "custom" | "iso15977"
  shankDiameter: number
  sleeveLength: number
  headStyle: "flat" | "dome" | "countersunk"
  headOuterDiameter: number
  headHeight: number
  mandrelStemDiameter: number
  mandrelExposedLength: number
  mandrelHeadOuterDiameter: number
  endStyle: "open" | "closed"
  installedState: "unset" | "set"
}

export function validateBlindRivetProps(
  p: BlindRivetShape,
  ctx: z.RefinementCtx,
): void {
  if (p.headOuterDiameter <= p.shankDiameter + 0.4) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Rivet flange outer diameter must exceed tubular shank diameter",
    })
  }
  if (p.mandrelStemDiameter >= p.shankDiameter - 0.3) {
    ctx.addIssue({
      code: "custom",
      path: ["mandrelStemDiameter"],
      message: "Mandrel stem diameter leaves insufficient tubular rivet wall",
    })
  }
}
