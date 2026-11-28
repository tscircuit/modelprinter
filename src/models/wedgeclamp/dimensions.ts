import {
  type WedgeClampModelPropsInput,
  wedgeClampModelPropsSchema,
} from "./schema"

export function getWedgeClampDimensions(input: WedgeClampModelPropsInput = {}) {
  const p = wedgeClampModelPropsSchema.parse(input)
  return {
    ...p,
    centerWedgePocketSpan: p.length - 2 * p.jawWidth,
  }
}
