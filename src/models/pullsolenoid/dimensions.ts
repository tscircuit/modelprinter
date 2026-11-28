import {
  type PullSolenoidModelPropsInput,
  pullSolenoidModelPropsSchema,
} from "./schema"

export function getPullSolenoidDimensions(
  input: PullSolenoidModelPropsInput = {},
) {
  const p = pullSolenoidModelPropsSchema.parse(input)
  return {
    ...p,
    extendedOverallLength: p.length + p.stroke,
  }
}
