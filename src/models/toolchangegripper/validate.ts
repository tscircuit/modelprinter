import type { z } from "zod"

export interface ToolChangeGripperShape {
  jawSpan: number
  overallHeight: number
  plateThickness: number
  seatInnerDiameter: number
  wrapAngle: number
  grooveWidth: number
  grooveDepth: number
  mounts: number
  mountHoleDiameter: number
  mountPitch: number
}

export function validateToolChangeGripperProps(
  p: ToolChangeGripperShape,
  ctx: z.RefinementCtx,
): void {
  if (p.grooveWidth >= p.plateThickness - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveWidth"],
      message: "Flange engagement groove width exceeds gripper fork thickness",
    })
  }
  if (p.mountPitch + p.mountHoleDiameter >= p.overallHeight - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitch"],
      message: "Mounting bolt pitch breaks through gripper heel height",
    })
  }
  if (p.grooveDepth * 2 >= p.seatInnerDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message: "Radial groove depth exceeds toolholder flange seat radius",
    })
  }
}
