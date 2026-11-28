import type { z } from "zod"

export interface CoaxConnectorShape {
  barrelOuterDiameter: number
  overallLength: number
  hexAcrossFlats: number
  hexHeight: number
  solderTailDiameter: number
  solderTailLength: number
  panelMount: boolean
  solderCup: boolean
}

export function validateCoaxConnectorProps(
  p: CoaxConnectorShape,
  ctx: z.RefinementCtx,
): void {
  if (p.barrelOuterDiameter >= p.hexAcrossFlats) {
    ctx.addIssue({
      code: "custom",
      path: ["barrelOuterDiameter"],
      message:
        "Threaded barrel outer diameter must be smaller than hex shoulder across-flats",
    })
  }
  if (p.solderTailDiameter >= p.barrelOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["solderTailDiameter"],
      message: "Rear solder cup diameter exceeds coaxial dielectric barrel",
    })
  }
  if (p.hexHeight + p.solderTailLength >= p.overallLength - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["overallLength"],
      message:
        "Overall length leaves insufficient threaded mating barrel projection",
    })
  }
}
