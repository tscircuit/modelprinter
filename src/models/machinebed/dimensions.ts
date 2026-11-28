import {
  type MachineBedModelPropsInput,
  machineBedModelPropsSchema,
} from "./schema"

export function getMachineBedDimensions(input: MachineBedModelPropsInput = {}) {
  const p = machineBedModelPropsSchema.parse(input)
  return {
    ...p,
    innerTroughWidth: p.railPitch - p.railWidth,
  }
}
