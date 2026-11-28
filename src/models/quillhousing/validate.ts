import type { z } from "zod"

export interface QuillHousingShape {
  boreDiameter: number
  outerDiameter: number
  length: number
  flangeOuterDiameter: number
  flangeThickness: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  clockAngle: number
}

export function validateQuillHousingProps(
  p: QuillHousingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.outerDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Quill bore leaves insufficient cylindrical barrel wall",
    })
  }
  if (
    p.boltCircleDiameter - p.holeDiameter < p.outerDiameter ||
    p.boltCircleDiameter + p.holeDiameter > p.flangeOuterDiameter - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Flange bolt circle collides with barrel OD or outer flange rim",
    })
  }
}
