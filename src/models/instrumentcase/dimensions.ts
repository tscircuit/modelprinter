import {
  type InstrumentCaseModelPropsInput,
  instrumentCaseModelPropsSchema,
} from "./schema"

export function getInstrumentCaseDimensions(
  input: InstrumentCaseModelPropsInput = {},
) {
  const p = instrumentCaseModelPropsSchema.parse(input)
  return {
    ...p,
    internalCardClearWidth:
      p.width - 2 * p.wallThickness - 2 * p.pcbGuideLipProjection,
  }
}
