import type { z } from "zod"

export interface MagneticFixtureShape {
  length: number
  width: number
  height: number
  poleWidth: number
  poleGap: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateMagneticFixtureProps(
  p: MagneticFixtureShape,
  ctx: z.RefinementCtx,
): void {
  if (p.poleWidth + p.poleGap >= p.length / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["poleWidth"],
      message: "Magnetic pole pitch exceeds chuck top plate length",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.length - 4 ||
    p.pitchY + p.holeDiameter > p.width - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Mounting holes break through magnetic block footprint",
    })
  }
}
