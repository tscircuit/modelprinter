import {
  type VBeltSheaveModelPropsInput,
  vBeltSheaveModelPropsSchema,
} from "./schema"

export function getVBeltSheaveDimensions(
  input: VBeltSheaveModelPropsInput = {},
) {
  const p = vBeltSheaveModelPropsSchema.parse(input)
  return {
    ...p,
    grooveRootDiameter: p.outerDiameter - 2 * p.grooveDepth,
  }
}
