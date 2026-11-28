import type { z } from "zod"

export interface ToolmakerViseShape {
  jawWidth: number
  jawHeight: number
  maxOpening: number
  length: number
  width: number
  height: number
  mountGrooveWidth: number
  mountGrooveDepth: number
  mountGrooveZ: number
}

export function validateToolmakerViseProps(
  p: ToolmakerViseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.jawWidth > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["jawWidth"],
      message: "Precision jaw width cannot exceed ground vise body width",
    })
  }
  if (p.jawHeight >= p.height - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["jawHeight"],
      message: "Jaw step height leaves insufficient base rail thickness",
    })
  }
  if (
    2 * p.mountGrooveDepth >= p.width - 20 ||
    p.mountGrooveZ + p.mountGrooveWidth / 2 >= p.height - p.jawHeight
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["mountGrooveDepth"],
      message: "Side clamp grooves undercut base rail",
    })
  }
}
