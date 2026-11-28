import type { z } from "zod"

export interface SerratedGratingShape {
  length: number
  width: number
  bearingBarHeight: number
  bearingBarThickness: number
  bearingBarPitch: number
  crossBarThickness: number
  crossBarPitch: number
  toothDepth: number
  toothPitch: number
  crossBarHeight: number
}

export function validateSerratedGratingProps(
  p: SerratedGratingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bearingBarThickness >= p.bearingBarPitch - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["bearingBarThickness"],
      message: "Bearing bar thickness closes open grating drainage slots",
    })
  }
  if (p.toothDepth + p.crossBarHeight >= p.bearingBarHeight - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["toothDepth"],
      message:
        "Serration notch depth and cross-bar embedment sever bearing bar web",
    })
  }
}
