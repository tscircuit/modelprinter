import type { z } from "zod"

export interface CartridgeMountShape {
  cartridgeSeatDiameter: number
  overallLength: number
  rails: number
  railWidth: number
  railHeight: number
  railPitch: number
  frontPlateThickness: number
  frontNozzleBore: number
  mounts: number
  mountHoleDiameter: number
  mountPitchX: number
  mountPitchY: number
}

export function validateCartridgeMountProps(
  p: CartridgeMountShape,
  ctx: z.RefinementCtx,
): void {
  if (p.frontNozzleBore >= p.cartridgeSeatDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["frontNozzleBore"],
      message: "Front nozzle bore fails to retain cartridge shoulder",
    })
  }
  if (p.mountPitchX + p.mountHoleDiameter >= p.overallLength - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Longitudinal bolt pitch exceeds cradle length",
    })
  }
  if (p.railWidth >= p.railPitch) {
    ctx.addIssue({
      code: "custom",
      path: ["railWidth"],
      message: "Support rail width causes parallel cradle rails to overlap",
    })
  }
}
