import type { z } from "zod"

export interface CartonFlowBrakeRollerShape {
  outerDiameter: number
  faceWidth: number
  shellWall: number
  axleDiameter: number
  shoes: number
  shoeOuterDiameter: number
  shoeAxialWidth: number
  shoeArcAngle: number
  shoePivotDiameter: number
  endCapThickness: number
}

export function validateCartonFlowBrakeRollerProps(
  p: CartonFlowBrakeRollerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.shoeOuterDiameter >= p.outerDiameter - 2 * p.shellWall) {
    ctx.addIssue({
      code: "custom",
      path: ["shoeOuterDiameter"],
      message: "Centrifugal brake shoe diameter exceeds inner drum bore",
    })
  }
  if (p.axleDiameter >= p.shoeOuterDiameter - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["axleDiameter"],
      message: "Central axle collides with internal brake shoe sweep",
    })
  }
  if (p.shoeAxialWidth + 2 * p.endCapThickness >= p.faceWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["shoeAxialWidth"],
      message: "Brake shoe width and end caps exceed roller face width",
    })
  }
}
