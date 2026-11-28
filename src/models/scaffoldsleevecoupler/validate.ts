import type { z } from "zod"

export interface ScaffoldSleeveCouplerShape {
  innerDiameter: number
  wallThickness: number
  length: number
  splitGap: number
  gates: number
  gateWidth: number
  gatePitch: number
  hingePinDiameter: number
  clampThreadDiameter: number
}

export function validateScaffoldSleeveCouplerProps(
  p: ScaffoldSleeveCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if ((p.gates - 1) * p.gatePitch + p.gateWidth > p.length - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["gatePitch"],
      message: "Clamp gate bands overhang sleeve coupler ends",
    })
  }
  if (p.splitGap >= p.innerDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["splitGap"],
      message: "Longitudinal clamp slot exceeds sleeve bore radius",
    })
  }
}
