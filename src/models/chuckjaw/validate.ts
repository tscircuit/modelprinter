import type { z } from "zod"

export interface ChuckJawShape {
  length: number
  width: number
  height: number
  steps: number
  stepHeight: number
  stepLength: number
  rackPitch: number
  rackDepth: number
  teeth: number
  mounts: number
  holeDiameter: number
  mountPitch: number
}

export function validateChuckJawProps(
  p: ChuckJawShape,
  ctx: z.RefinementCtx,
): void {
  if (p.mountPitch + p.holeDiameter > p.length - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitch"],
      message: "Jaw mounting bolt pitch breaks through jaw length",
    })
  }
  if (p.rackDepth >= p.height / 3) {
    ctx.addIssue({
      code: "custom",
      path: ["rackDepth"],
      message: "Underside serration rack depth weakens jaw root section",
    })
  }
}
