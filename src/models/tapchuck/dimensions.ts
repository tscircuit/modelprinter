import {
  type TapChuckModelPropsInput,
  tapChuckModelPropsSchema,
} from "./schema"

export function getTapChuckDimensions(input: TapChuckModelPropsInput = {}) {
  const p = tapChuckModelPropsSchema.parse(input)
  return {
    ...p,
    projectedNoseLength: p.overallLength - p.shankLength,
  }
}
