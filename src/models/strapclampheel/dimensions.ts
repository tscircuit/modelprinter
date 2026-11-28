import {
  type StrapClampHeelModelPropsInput,
  strapClampHeelModelPropsSchema,
} from "./schema"

export function getStrapClampHeelDimensions(
  input: StrapClampHeelModelPropsInput = {},
) {
  const p = strapClampHeelModelPropsSchema.parse(input)
  return {
    ...p,
    saddleFloorElevation: p.height - p.seatDepth,
  }
}
