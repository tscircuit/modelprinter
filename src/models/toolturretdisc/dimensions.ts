import {
  type ToolTurretDiscModelPropsInput,
  toolTurretDiscModelPropsSchema,
} from "./schema"

export function getToolTurretDiscDimensions(
  input: ToolTurretDiscModelPropsInput = {},
) {
  const p = toolTurretDiscModelPropsSchema.parse(input)
  return {
    ...p,
    radialWebToBoltCircle:
      p.outerDiameter / 2 - p.pocketDepth - p.boltCircleDiameter / 2,
  }
}
