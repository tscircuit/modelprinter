import {
  type ShieldAnchorModelPropsInput,
  shieldAnchorModelPropsSchema,
} from "./schema"

export function getShieldAnchorDimensions(
  input: ShieldAnchorModelPropsInput = {},
) {
  const p = shieldAnchorModelPropsSchema.parse(input)
  return {
    ...p,
    shellInnerBore: p.outerDiameter - 2 * p.shellWall,
  }
}
