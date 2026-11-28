import type { z } from "zod"

export interface EyeBoltShape {
  spec: "custom" | "din580"
  threadDiameter: number
  studLength: number
  threadCoverage: "full" | "partial"
  eyeInnerDiameter: number
  eyeSectionDiameter: number
  shoulderOuterDiameter: number
  shoulderHeight: number
  eyeClosure: "closed" | "welded" | "bent"
  eyeOrientationPlane: "axial" | "transverse"
}

export function validateEyeBoltProps(
  p: EyeBoltShape,
  ctx: z.RefinementCtx,
): void {
  if (p.shoulderOuterDiameter <= p.threadDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["shoulderOuterDiameter"],
      message: "Seating shoulder diameter must exceed threaded stud diameter",
    })
  }
}
