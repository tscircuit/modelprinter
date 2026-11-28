import {
  type RectRoundTransitionModelPropsInput,
  rectRoundTransitionModelPropsSchema,
} from "./schema"

export function getRectRoundTransitionDimensions(
  input: RectRoundTransitionModelPropsInput = {},
) {
  const p = rectRoundTransitionModelPropsSchema.parse(input)
  return {
    ...p,
    flangeOuterWidth: p.inletWidth + 2 * p.flangeWidth,
  }
}
