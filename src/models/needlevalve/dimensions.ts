import {
  type NeedleValveModelPropsInput,
  needleValveModelPropsSchema,
} from "./schema"

export function getNeedleValveDimensions(
  input: NeedleValveModelPropsInput = {},
) {
  const p = needleValveModelPropsSchema.parse(input)
  return {
    ...p,
    totalHeightAboveCenterline: p.bodyHeight / 2 + p.bonnetProjectionLength,
  }
}
