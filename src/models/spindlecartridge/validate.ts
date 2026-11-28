import type { z } from "zod"

export interface SpindleCartridgeShape {
  bodyOuterDiameter: number
  length: number
  flangeOuterDiameter: number
  flangeThickness: number
  rearPilotDiameter: number
  pilotLength: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  noseDiameter: number
  noseLength: number
  axisBoreDiameter: number
}

export function validateSpindleCartridgeProps(
  p: SpindleCartridgeShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.axisBoreDiameter >= p.noseDiameter - 4 ||
    p.noseDiameter > p.bodyOuterDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["axisBoreDiameter"],
      message:
        "Drawbar bore or spindle nose diameter invalid for cartridge body",
    })
  }
  if (
    p.boltCircleDiameter - p.holeDiameter < p.bodyOuterDiameter ||
    p.boltCircleDiameter + p.holeDiameter > p.flangeOuterDiameter - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Cartridge flange bolt circle breaks barrel or rim clearance",
    })
  }
}
