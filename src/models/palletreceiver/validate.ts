import type { z } from "zod"

export interface PalletReceiverShape {
  length: number
  width: number
  height: number
  rails: number
  railWidth: number
  railHeight: number
  railPitch: number
  keySlotWidth: number
  keySlotDepth: number
  sockets: number
  socketDiameter: number
  socketDepth: number
  pitchX: number
  pitchY: number
  mounts: number
  holeDiameter: number
  mountPitchX: number
  mountPitchY: number
}

export function validatePalletReceiverProps(
  p: PalletReceiverShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.mountPitchX + p.holeDiameter > p.length - 2 ||
    p.mountPitchY + p.holeDiameter > p.width - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Table mounting bolts break through receiver subplate perimeter",
    })
  }
  if (p.socketDepth >= p.height - 5) {
    ctx.addIssue({
      code: "custom",
      path: ["socketDepth"],
      message: "Locking receptacles break through receiver subplate base",
    })
  }
}
