import {
  type MoldMountingClampModelPropsInput,
  moldMountingClampModelPropsSchema,
} from "./schema"

export function getMoldMountingClampDimensions(
  input: MoldMountingClampModelPropsInput = {},
) {
  const p = moldMountingClampModelPropsSchema.parse(input)
  return {
    ...p,
    housingSideWallThickness: (p.width - p.wedgeWidth) / 2,
  }
}
