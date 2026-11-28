import type { z } from "zod"

export interface PipeGroovedTeeShape {
  pipeOuterDiameter: number
  runSpan: number
  branchAngle: number
  grooveWidth: number
  grooveDiameter: number
  wallThickness: number
  customGrooved: boolean
}

export function validatePipeGroovedTeeProps(
  p: PipeGroovedTeeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.grooveDiameter >= p.pipeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDiameter"],
      message:
        "Coupling groove root diameter must be smaller than pipe outer diameter",
    })
  }
  if (p.pipeOuterDiameter - 2 * p.wallThickness >= p.grooveDiameter - 0.4) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Groove root cuts through remaining pipe wall ligament",
    })
  }
  if (p.runSpan <= 2 * p.pipeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["runSpan"],
      message:
        "Main run span leaves insufficient clearance for branch and end grooves",
    })
  }
}
