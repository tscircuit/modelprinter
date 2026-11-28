import type { z } from "zod"

export interface RollerChainShape {
  pitch: number
  links: number
  rollerDiameter: number
  outerWidth: number
  chainStyle: "bushedroller" | "leaf" | "doublepitch"
  pinDiameter: number
  innerClearanceWidth: number
  bushingOuterDiameter: number
}

export function validateRollerChainProps(
  p: RollerChainShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bushingOuterDiameter >= p.rollerDiameter - 0.3) {
    ctx.addIssue({
      code: "custom",
      path: ["bushingOuterDiameter"],
      message: "Bushing outer diameter must fit inside hardened chain roller",
    })
  }
  if (p.pinDiameter >= p.bushingOuterDiameter - 0.3) {
    ctx.addIssue({
      code: "custom",
      path: ["pinDiameter"],
      message: "Chain rivet pin diameter exceeds bushing bore",
    })
  }
  if (p.innerClearanceWidth >= p.outerWidth - 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["innerClearanceWidth"],
      message: "Inner roller width leaves no thickness for side link plates",
    })
  }
}
