import type { z } from "zod"

export interface InstrumentCaseShape {
  width: number
  depth: number
  height: number
  wallThickness: number
  outerCornerRadius: number
  frontBezelDepth: number
  pcbGuideLipProjection: number
  lidClosureStyle: "rearscrew" | "topclam" | "snap"
  screws: number
  rearScrewPitch: [number, number]
}

export function validateInstrumentCaseProps(
  p: InstrumentCaseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.rearScrewPitch[0] >= p.width - 2 * p.wallThickness - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["rearScrewPitch"],
      message: "Rear panel screw X-pitch breaks outside enclosure side walls",
    })
  }
  if (p.rearScrewPitch[1] >= p.height - 2 * p.wallThickness - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["rearScrewPitch"],
      message:
        "Rear panel screw Y-pitch breaks outside enclosure top/bottom walls",
    })
  }
  if (p.frontBezelDepth >= p.depth - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["frontBezelDepth"],
      message: "Front bezel depth consumes internal instrument cavity",
    })
  }
}
