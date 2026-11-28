import {
  type SpreaderBarModelPropsInput,
  spreaderBarModelPropsSchema,
} from "./schema"

export function getSpreaderBarDimensions(
  input: SpreaderBarModelPropsInput = {},
) {
  const p = spreaderBarModelPropsSchema.parse(input)
  return {
    ...p,
    tubeInnerDiameter: p.outerDiameter - 2 * p.wallThickness,
  }
}
