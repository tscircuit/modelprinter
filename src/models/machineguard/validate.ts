import type { z } from "zod"

export interface MachineGuardShape {
  width: number
  height: number
  depth: number
  wallThickness: number
  frontRadius: number
  tabs: number
  tabWidth: number
  tabThickness: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateMachineGuardProps(
  p: MachineGuardShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holeDiameter >= p.tabWidth - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Fastener hole breaks through mounting ear tab width",
    })
  }
  if (2 * p.frontRadius < p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["frontRadius"],
      message: "Curved front shield diameter cannot span guard width",
    })
  }
  if (p.wallThickness >= p.depth / 5) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Panel wall thickness exceeds guard enclosure depth",
    })
  }
}
