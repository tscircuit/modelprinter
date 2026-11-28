import type { z } from "zod"

export interface GrabChainHookShape {
  overallHeight: number
  overallWidth: number
  bodyThickness: number
  slotWidth: number
  slotDepth: number
  saddleBendRadius: number
  eyeInnerDiameter: number
  eyeOuterDiameter: number
}

export function validateGrabChainHookProps(
  p: GrabChainHookShape,
  ctx: z.RefinementCtx,
): void {
  if (p.eyeInnerDiameter >= p.eyeOuterDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["eyeInnerDiameter"],
      message: "Rigging eye inner bore leaves insufficient outer ring wall",
    })
  }
  if (p.slotWidth >= p.overallWidth - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["slotWidth"],
      message: "Chain grab slot width exceeds hook body width",
    })
  }
  if (p.slotDepth + p.eyeOuterDiameter >= p.overallHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["slotDepth"],
      message: "Chain slot depth and upper eye exceed hook height",
    })
  }
}
