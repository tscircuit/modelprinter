import type { z } from "zod"

export interface VacuumFixturePlateShape {
  length: number
  width: number
  thickness: number
  grooveWidth: number
  grooveDepth: number
  gridPitch: number
  edgeMargin: number
  portBsppNominal: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateVacuumFixturePlateProps(
  p: VacuumFixturePlateShape,
  ctx: z.RefinementCtx,
): void {
  if (p.grooveDepth >= p.thickness - 5 || p.grooveWidth >= p.gridPitch - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message:
        "Vacuum grid grooves weaken plate floor or merge across grid lands",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.length - 3 ||
    p.pitchY + p.holeDiameter > p.width - 3
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Perimeter mounting holes break through vacuum plate edges",
    })
  }
}
