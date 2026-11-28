import type { z } from "zod"

export interface DiaphragmValveShape {
  boreDiameter: number
  bodyLength: number
  handwheelDiameter: number
  spigotOuterDiameter: number
  bonnetWidth: number
  overallHeight: number
  weirBody: boolean
  inlineMount: boolean
}

export function validateDiaphragmValveProps(
  p: DiaphragmValveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.spigotOuterDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Flow bore exceeds plain spigot outer wall",
    })
  }
  if (p.bonnetWidth >= p.bodyLength) {
    ctx.addIssue({
      code: "custom",
      path: ["bonnetWidth"],
      message: "Diaphragm bonnet width exceeds end-to-end spigot length",
    })
  }
  if (p.spigotOuterDiameter >= p.overallHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["overallHeight"],
      message:
        "Overall actuator height must exceed inline pipe spigot diameter",
    })
  }
}
