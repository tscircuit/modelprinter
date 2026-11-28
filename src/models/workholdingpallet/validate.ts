import type { z } from "zod"

export interface WorkholdingPalletShape {
  length: number
  width: number
  thickness: number
  keys: number
  keyWidth: number
  keyHeight: number
  keyLength: number
  keyPitch: number
  seats: number
  seatDiameter: number
  seatDepth: number
  pitchX: number
  pitchY: number
}

export function validateWorkholdingPalletProps(
  p: WorkholdingPalletShape,
  ctx: z.RefinementCtx,
): void {
  if (p.seatDepth >= p.thickness - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["seatDepth"],
      message: "Pull-stud counterbore seat breaks through pallet top deck",
    })
  }
  if (
    p.pitchX + p.seatDiameter > p.length - 6 ||
    p.pitchY + p.seatDiameter > p.width - 6
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Zero-point stud seats break through pallet perimeter",
    })
  }
}
