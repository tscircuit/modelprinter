import {
  type TiltingViseBaseModelPropsInput,
  tiltingViseBaseModelPropsSchema,
} from "./schema"

export function getTiltingViseBaseDimensions(
  input: TiltingViseBaseModelPropsInput = {},
) {
  const p = tiltingViseBaseModelPropsSchema.parse(input)
  return {
    ...p,
    outerRockerSpan: p.sideGap + 2 * p.rockerThickness,
  }
}
