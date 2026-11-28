import {
  type HoseBarbReducerModelPropsInput,
  hoseBarbReducerModelPropsSchema,
} from "./schema"

export function getHoseBarbReducerDimensions(
  input: HoseBarbReducerModelPropsInput = {},
) {
  const p = hoseBarbReducerModelPropsSchema.parse(input)
  return {
    ...p,
    hoseBoreReductionStep:
      (p.primaryHoseInnerDiameter - p.reducedHoseInnerDiameter) / 2,
  }
}
