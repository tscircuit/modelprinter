import {
  type RivetShelfBeamModelPropsInput,
  rivetShelfBeamModelPropsSchema,
} from "./schema"

export function getRivetShelfBeamDimensions(
  input: RivetShelfBeamModelPropsInput = {},
) {
  const p = rivetShelfBeamModelPropsSchema.parse(input)
  return {
    ...p,
    lowerWebHeight: p.height - p.stepHeight,
  }
}
