import type { z } from "zod"

export interface DuctGrilleShape {
  faceWidth: number
  faceHeight: number
  neckWidth: number
  neckHeight: number
  neckDepth: number
  bars: number
  barThickness: number
  barPitch: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateDuctGrilleProps(
  p: DuctGrilleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckWidth >= p.faceWidth - 8 || p.neckHeight >= p.faceHeight - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["neckWidth"],
      message: "Duct neck opening leaves insufficient front bezel flange",
    })
  }
  if (
    p.barThickness >= p.barPitch ||
    (p.bars - 1) * p.barPitch + p.barThickness > p.neckWidth
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["bars"],
      message: "Fixed louver bars exceed grille neck opening width",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.faceWidth - 2 ||
    p.pitchY + p.holeDiameter > p.faceHeight - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Bezel mounting holes break through grille face perimeter",
    })
  }
}
