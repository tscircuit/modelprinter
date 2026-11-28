import type { z } from "zod"

export interface RackRowSpacerShape {
  length: number
  width: number
  height: number
  thickness: number
  saddleInnerWidth: number
  saddleDepth: number
  endHoles: number
  holeDiameter: number
  pitchX: number
  pitchZ: number
}

export function validateRackRowSpacerProps(
  p: RackRowSpacerShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.saddleDepth >= p.length - 20) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleDepth"],
      message:
        "Upright saddle pockets leave insufficient spacer strut web length",
    })
  }
  if (p.pitchZ + p.holeDiameter > p.height - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchZ"],
      message: "Vertical bolt pitch breaks through end saddle height",
    })
  }
}
