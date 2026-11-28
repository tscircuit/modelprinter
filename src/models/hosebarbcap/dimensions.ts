import {
  type HoseBarbCapModelPropsInput,
  hoseBarbCapModelPropsSchema,
} from "./schema"

export function getHoseBarbCapDimensions(
  input: HoseBarbCapModelPropsInput = {},
) {
  const p = hoseBarbCapModelPropsSchema.parse(input)
  return {
    ...p,
    barbedInsertSpan: p.barbs * p.barbPitch,
  }
}
