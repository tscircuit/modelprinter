import type { z } from "zod"

export interface RackCaseShape {
  rackInterfaceStandard: "eia310d19in1u" | "eia310d19in2u" | "custom"
  panelSpanWidth: number
  chassisBodyWidth: number
  chassisDepth: number
  panelHeight: number
  rackUnitPitch: number
  sheetThickness: number
  earHoleDiameter: number
  earHolePitch: [number, number]
  earPosition: "front" | "mid" | "both"
}

export function validateRackCaseProps(
  p: RackCaseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.chassisBodyWidth >= p.panelSpanWidth - 12) {
    ctx.addIssue({
      code: "custom",
      path: ["chassisBodyWidth"],
      message:
        "Chassis body width leaves insufficient rack-mounting ear flange",
    })
  }
  if (p.earHolePitch[0] + p.earHoleDiameter >= p.panelSpanWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["earHolePitch"],
      message: "Rack ear mounting holes break out of front panel width",
    })
  }
  if (p.earHolePitch[0] - p.earHoleDiameter <= p.chassisBodyWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["earHolePitch"],
      message: "Rack ear mounting holes collide with chassis side walls",
    })
  }
}
