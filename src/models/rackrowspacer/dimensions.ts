import {
  type RackRowSpacerModelPropsInput,
  rackRowSpacerModelPropsSchema,
} from "./schema"

export function getRackRowSpacerDimensions(
  input: RackRowSpacerModelPropsInput = {},
) {
  const p = rackRowSpacerModelPropsSchema.parse(input)
  return {
    ...p,
    strutWebSpan: p.length - 2 * p.saddleDepth,
  }
}
