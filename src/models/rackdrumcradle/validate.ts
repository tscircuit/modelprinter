import type { z } from "zod"

export interface RackDrumCradleShape {
  span: number
  depth: number
  arcRadius: number
  arcAngle: number
  stockWidth: number
  stockThickness: number
  saddleWidth: number
  saddleDepth: number
  saddleLength: number
  holes: number
  holeDiameter: number
}

export function validateRackDrumCradleProps(
  p: RackDrumCradleShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.saddleLength >= p.span - 80) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleLength"],
      message: "End beam saddles encroach on drum cradle pocket",
    })
  }
  if (p.holeDiameter >= p.saddleWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Safety-bolt hole breaks through beam saddle width",
    })
  }
}
