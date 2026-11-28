import type { z } from "zod"

export interface PipeFlangeShape {
  nominalPipeSize: number
  outerDiameter: number
  flangeThickness: number
  boltCircleDiameter: number
  holes: number
  endConnection: "female" | "slipon" | "weldneck"
  sealingFace: "flat" | "raised" | "rtj"
  boltHoleDiameter: number
  boreAlignment: "onaxis" | "eccentric"
  plateProfile: "roundplate" | "oval" | "square"
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
  boltPattern: "equallyspaced" | "straddle"
}

export function validatePipeFlangeProps(
  p: PipeFlangeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boltCircleDiameter + p.boltHoleDiameter >= p.outerDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Bolt holes break through outer flange perimeter",
    })
  }
  if (p.boltCircleDiameter - p.boltHoleDiameter <= p.nominalPipeSize + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["nominalPipeSize"],
      message: "Center pipe bore collides with flange bolt circle",
    })
  }
}
