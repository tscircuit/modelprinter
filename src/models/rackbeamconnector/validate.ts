import type { z } from "zod"

export interface RackBeamConnectorShape {
  height: number
  width: number
  thickness: number
  hooks: number
  hookPitch: number
  hookWidth: number
  hookDrop: number
  hookDepth: number
  throatGap: number
  beamHoles: number
  holeDiameter: number
  beamHolePitch: number
}

export function validateRackBeamConnectorProps(
  p: RackBeamConnectorShape,
  ctx: z.RefinementCtx,
): void {
  if ((p.hooks - 1) * p.hookPitch + p.hookDrop >= p.height - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["hooks"],
      message: "Teardrop hook array exceeds connector shoe height",
    })
  }
  if (p.throatGap >= p.hookDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["throatGap"],
      message: "Upright column throat gap cannot exceed hook engagement depth",
    })
  }
  if ((p.beamHoles - 1) * p.beamHolePitch + p.holeDiameter >= p.height - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["beamHolePitch"],
      message: "Safety-pin hole pitch exceeds connector web height",
    })
  }
}
