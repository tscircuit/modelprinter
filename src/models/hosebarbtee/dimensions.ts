import {
  type HoseBarbTeeModelPropsInput,
  hoseBarbTeeModelPropsSchema,
} from "./schema"

export function getHoseBarbTeeDimensions(
  input: HoseBarbTeeModelPropsInput = {},
) {
  const p = hoseBarbTeeModelPropsSchema.parse(input)
  return {
    ...p,
    halfRunLegLength: p.runEndToEndSpan / 2,
  }
}
