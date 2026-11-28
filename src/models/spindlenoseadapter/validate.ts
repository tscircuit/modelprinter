import type { z } from "zod"

export interface SpindleNoseAdapterShape {
  outerDiameter: number
  thickness: number
  pilotDiameter: number
  pilotHeight: number
  boreDiameter: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  driveKeys: number
  keyWidth: number
  keyDepth: number
  keyRadius: number
  holeClockAngle: number
  keyClockAngle: number
}

export function validateSpindleNoseAdapterProps(
  p: SpindleNoseAdapterShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.boreDiameter >= p.pilotDiameter - 6 ||
    p.pilotDiameter >= p.outerDiameter - 10
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pilotDiameter"],
      message:
        "Locating pilot register conflicts with center bore or outer rim",
    })
  }
  if (p.boltCircleDiameter + p.holeDiameter > p.outerDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Mounting bolt circle breaks through adapter perimeter",
    })
  }
  if (p.keyDepth >= p.thickness - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["keyDepth"],
      message:
        "Radial drive key slot cuts completely through adapter thickness",
    })
  }
}
