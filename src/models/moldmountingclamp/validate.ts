import type { z } from "zod"

export interface MoldMountingClampShape {
  length: number
  width: number
  height: number
  hookLength: number
  hookDrop: number
  pivotDiameter: number
  wedgeAngle: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
  wedgeLength: number
  wedgeWidth: number
  driveThreadDiameter: number
}

export function validateMoldMountingClampProps(
  p: MoldMountingClampShape,
  ctx: z.RefinementCtx,
): void {
  if (p.wedgeWidth >= p.width - 10 || p.wedgeLength >= p.length - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["wedgeWidth"],
      message: "Enclosed actuator wedge exceeds clamp housing cavity",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.length - 3 ||
    p.pitchY + p.holeDiameter > p.width - 3
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Platen bolt pattern breaks through clamp housing perimeter",
    })
  }
}
