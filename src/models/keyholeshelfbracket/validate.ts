import type { z } from "zod"

export interface KeyholeShelfBracketShape {
  length: number
  height: number
  thickness: number
  edgeFlangeWidth: number
  hooks: number
  hookPitch: number
  hookWidth: number
  hookHeight: number
  hookDepth: number
  throatWidth: number
}

export function validateKeyholeShelfBracketProps(
  p: KeyholeShelfBracketShape,
  ctx: z.RefinementCtx,
): void {
  if ((p.hooks - 1) * p.hookPitch + p.hookHeight > p.height - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["hookPitch"],
      message: "Rear keyhole hooks exceed vertical bracket leg height",
    })
  }
  if (p.throatWidth >= p.hookDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["throatWidth"],
      message: "Hook throat slot exceeds hook projection depth",
    })
  }
}
