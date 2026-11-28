import {
  type HoistCeilingClevisModelPropsInput,
  hoistCeilingClevisModelPropsSchema,
} from "./schema"

export function getHoistCeilingClevisDimensions(
  input: HoistCeilingClevisModelPropsInput = {},
) {
  const p = hoistCeilingClevisModelPropsSchema.parse(input)
  return {
    ...p,
    outerCheekSpan: p.clevisJawGap + 2 * p.cheekThickness,
  }
}
