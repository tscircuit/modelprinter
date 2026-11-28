import {
  type JAnchorBoltModelPropsInput,
  jAnchorBoltModelPropsSchema,
} from "./schema"

export function getJAnchorBoltDimensions(
  input: JAnchorBoltModelPropsInput = {},
) {
  const p = jAnchorBoltModelPropsSchema.parse(input)
  return {
    ...p,
    outerHookWidth: 2 * p.hookCenterRadius + p.rodDiameter,
  }
}
