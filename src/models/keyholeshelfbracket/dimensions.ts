import {
  type KeyholeShelfBracketModelPropsInput,
  keyholeShelfBracketModelPropsSchema,
} from "./schema"

export function getKeyholeShelfBracketDimensions(
  input: KeyholeShelfBracketModelPropsInput = {},
) {
  const p = keyholeShelfBracketModelPropsSchema.parse(input)
  return {
    ...p,
    hookSpanHeight: (p.hooks - 1) * p.hookPitch + p.hookHeight,
  }
}
