import {
  type WeldTorchHolderModelPropsInput,
  weldTorchHolderModelPropsSchema,
} from "./schema"

export function getWeldTorchHolderDimensions(
  input: WeldTorchHolderModelPropsInput = {},
) {
  const p = weldTorchHolderModelPropsSchema.parse(input)
  return {
    ...p,
    innerSaddleClearGap: p.saddleSpan - p.saddleWidth,
  }
}
