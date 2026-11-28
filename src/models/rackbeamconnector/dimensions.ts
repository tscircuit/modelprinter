import {
  type RackBeamConnectorModelPropsInput,
  rackBeamConnectorModelPropsSchema,
} from "./schema"

export function getRackBeamConnectorDimensions(
  input: RackBeamConnectorModelPropsInput = {},
) {
  const p = rackBeamConnectorModelPropsSchema.parse(input)
  return {
    ...p,
    hookTipThickness: p.hookDepth - p.throatGap,
  }
}
