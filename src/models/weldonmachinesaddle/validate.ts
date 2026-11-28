import type { z } from "zod"

export interface WeldonMachineSaddleShape {
  tubeOuterDiameter: number
  wrapAngle: number
  axialWidth: number
  saddleThickness: number
  earHeight: number
  earWidth: number
  earThickness: number
  earHoles: number
  holeDiameter: number
  earPitch: number
  gussetThickness: number
}

export function validateWeldonMachineSaddleProps(
  p: WeldonMachineSaddleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holeDiameter >= p.earWidth - 4 || p.holeDiameter >= p.earHeight - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Ear mounting bolt bore breaks through mounting ear edges",
    })
  }
  if (p.earPitch <= p.earWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["earPitch"],
      message: "Twin mounting ears overlap across saddle span",
    })
  }
}
