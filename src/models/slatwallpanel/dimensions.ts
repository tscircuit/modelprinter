import {
  type SlatwallPanelModelPropsInput,
  slatwallPanelModelPropsSchema,
} from "./schema"

export function getSlatwallPanelDimensions(
  input: SlatwallPanelModelPropsInput = {},
) {
  const p = slatwallPanelModelPropsSchema.parse(input)
  return {
    ...p,
    backWallLigament: p.thickness - p.slotDepth,
  }
}
