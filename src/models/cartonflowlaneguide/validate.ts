import type { z } from "zod"

export interface CartonFlowLaneGuideShape {
  length: number
  height: number
  thickness: number
  baseWidth: number
  entryWidth: number
  entryLength: number
  hooks: number
  hookWidth: number
  hookDepth: number
  hookThroat: number
}

export function validateCartonFlowLaneGuideProps(
  p: CartonFlowLaneGuideShape,
  ctx: z.RefinementCtx,
): void {
  if (p.entryWidth <= p.baseWidth || p.entryLength >= p.length / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["entryWidth"],
      message:
        "Infeed funnel must flare wider than base and fit within guide length",
    })
  }
  if (p.hookThroat >= p.hookDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["hookThroat"],
      message: "Hook throat exceeds hook engagement depth",
    })
  }
}
