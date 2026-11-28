import {
  type HandrailWallBracketModelPropsInput,
  handrailWallBracketModelPropsSchema,
} from "./schema"

export function getHandrailWallBracketDimensions(
  input: HandrailWallBracketModelPropsInput = {},
) {
  const p = handrailWallBracketModelPropsSchema.parse(input)
  return {
    ...p,
    wallClearanceGap: p.wallReach - p.railOuterDiameter / 2,
  }
}
