import type { z } from "zod"

export interface MachineBedShape {
  length: number
  width: number
  height: number
  wallThickness: number
  railWidth: number
  railHeight: number
  railPitch: number
  ribs: number
  ribThickness: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateMachineBedProps(
  p: MachineBedShape,
  ctx: z.RefinementCtx,
): void {
  if (p.railPitch <= p.railWidth || p.railPitch + p.railWidth > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["railPitch"],
      message:
        "Guideway rail center pitch overlaps or overhangs machine bed width",
    })
  }
  if (p.railHeight >= p.height / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["railHeight"],
      message:
        "Raised guideway seat height leaves insufficient ribbed bed depth",
    })
  }
  if (p.pitchY + p.holeDiameter > p.width - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchY"],
      message:
        "Transverse anchor bolt pitch breaks through machine bed side wall",
    })
  }
}
