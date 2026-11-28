import {
  type SerratedGratingModelPropsInput,
  serratedGratingModelPropsSchema,
} from "./schema"

export function getSerratedGratingDimensions(
  input: SerratedGratingModelPropsInput = {},
) {
  const p = serratedGratingModelPropsSchema.parse(input)
  return {
    ...p,
    clearOpeningBetweenBars: p.bearingBarPitch - p.bearingBarThickness,
  }
}
