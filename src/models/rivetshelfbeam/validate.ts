import type { z } from "zod"

export interface RivetShelfBeamShape {
  length: number
  height: number
  width: number
  thickness: number
  stepWidth: number
  stepHeight: number
  studsPerEnd: number
  studPitch: number
  stemDiameter: number
  headDiameter: number
  headThickness: number
  neckLength: number
}

export function validateRivetShelfBeamProps(
  p: RivetShelfBeamShape,
  ctx: z.RefinementCtx,
): void {
  if (p.stepHeight >= p.height - 10 || p.stepWidth >= p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["stepHeight"],
      message: "Decking step ledge exceeds beam cross-section",
    })
  }
  if (
    p.headDiameter <= p.stemDiameter ||
    (p.studsPerEnd - 1) * p.studPitch + p.headDiameter > p.height
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["studPitch"],
      message:
        "End rivet studs exceed beam end height or lack mushroom head shoulder",
    })
  }
}
