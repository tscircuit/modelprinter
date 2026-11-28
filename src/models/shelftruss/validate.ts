import type { z } from "zod"

export interface ShelfTrussShape {
  length: number
  height: number
  wireDiameter: number
  webPitch: number
  endTabs: number
  tabWidth: number
  tabLength: number
  holeDiameter: number
}

export function validateShelfTrussProps(
  p: ShelfTrussShape,
  ctx: z.RefinementCtx,
): void {
  if (3 * p.wireDiameter >= p.height || p.webPitch >= p.length) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message:
        "Chord wire diameter closes truss depth or web pitch exceeds span",
    })
  }
  if (p.holeDiameter >= Math.min(p.tabWidth, p.tabLength) - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Mounting hole breaks through end tab edges",
    })
  }
}
