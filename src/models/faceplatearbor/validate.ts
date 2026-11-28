import type { z } from "zod"

export interface FaceplateArborShape {
  shankDiameter: number
  shankLength: number
  plateDiameter: number
  plateThickness: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  clockAngle: number
}

export function validateFaceplateArborProps(
  p: FaceplateArborShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.boltCircleDiameter + p.holeDiameter > p.plateDiameter - 3 ||
    p.boltCircleDiameter - p.holeDiameter <= p.shankDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message:
        "Faceplate bolt circle breaks through outer rim or intersects rear shank",
    })
  }
}
