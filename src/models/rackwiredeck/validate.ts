import type { z } from "zod"

export interface RackWireDeckShape {
  width: number
  depth: number
  wireDiameter: number
  pitchX: number
  pitchY: number
  waterfallDrop: number
  channels: number
  channelWidth: number
  channelHeight: number
  channelThickness: number
  channelPitch: number
}

export function validateRackWireDeckProps(
  p: RackWireDeckShape,
  ctx: z.RefinementCtx,
): void {
  if ((p.channels - 1) * p.channelPitch + p.channelWidth > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["channelPitch"],
      message: "Underside reinforcement channels exceed wire deck width",
    })
  }
  if (p.wireDiameter >= Math.min(p.pitchX, p.pitchY) / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message: "Mesh wire diameter closes grid aperture",
    })
  }
}
