import type { z } from "zod"

export interface ClevisHookShape {
  height: number
  width: number
  bodySection: number
  throatOpening: number
  bendRadius: number
  forkGap: number
  forkEarThickness: number
  pinDiameter: number
}

export function validateClevisHookProps(
  p: ClevisHookShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.bendRadius + 2 * p.bodySection > p.width + 10) {
    ctx.addIssue({
      code: "custom",
      path: ["bodySection"],
      message: "Hook shank section and bend radius exceed overall hook width",
    })
  }
  if (p.throatOpening >= p.width - p.bodySection) {
    ctx.addIssue({
      code: "custom",
      path: ["throatOpening"],
      message: "Throat opening leaves insufficient hook tip return",
    })
  }
  if (p.pinDiameter >= p.bodySection + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pinDiameter"],
      message: "Clevis pin diameter exceeds upper yoke ear ligament",
    })
  }
}
