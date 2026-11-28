import type { z } from "zod"

export interface BenchViseShape {
  jawWidth: number
  jawHeight: number
  jawOpening: number
  bodyLength: number
  bodyWidth: number
  bodyHeight: number
  swivelBaseDiameter: number
  mounts: number
  mountBoltCircle: number
  mountSlotWidth: number
  mountSlotLength: number
  leadscrewDiameter: number
}

export function validateBenchViseProps(
  p: BenchViseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.mountBoltCircle + p.mountSlotWidth >= p.swivelBaseDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["mountBoltCircle"],
      message: "Mounting bolt circle breaks outside swivel base perimeter",
    })
  }
  if (p.leadscrewDiameter >= p.bodyHeight - p.jawHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["leadscrewDiameter"],
      message: "Leadscrew diameter exceeds lower slide beam height",
    })
  }
}
