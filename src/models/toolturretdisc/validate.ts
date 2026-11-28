import type { z } from "zod"

export interface ToolTurretDiscShape {
  outerDiameter: number
  thickness: number
  pockets: number
  pocketWidth: number
  pocketHeight: number
  pocketDepth: number
  boreDiameter: number
  keywayWidth: number
  keywayDepth: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  clockAngle: number
}

export function validateToolTurretDiscProps(
  p: ToolTurretDiscShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.outerDiameter / 2 - p.pocketDepth <=
    (p.boltCircleDiameter + p.holeDiameter) / 2 + 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pocketDepth"],
      message: "Peripheral tool pockets intersect hub indexing bolt circle",
    })
  }
  if (
    p.boltCircleDiameter - p.holeDiameter <=
    p.boreDiameter + 2 * p.keywayDepth
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Indexing bolt circle collides with keyed central bore",
    })
  }
}
