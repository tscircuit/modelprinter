import type { z } from "zod"

export interface PipeViseShape {
  pipeCapacity: number
  jawVAngle: number
  jawWidth: number
  baseWidth: number
  baseLength: number
  height: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validatePipeViseProps(
  p: PipeViseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.pipeCapacity >= p.baseWidth - 16 || p.pipeCapacity >= p.height - 30) {
    ctx.addIssue({
      code: "custom",
      path: ["pipeCapacity"],
      message: "Pipe outer diameter capacity exceeds yoke frame throat",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.baseWidth - 4 ||
    p.pitchY + p.holeDiameter > p.baseLength - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Base bolt holes break through yoke foot",
    })
  }
}
