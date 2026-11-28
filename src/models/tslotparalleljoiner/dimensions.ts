import {
  type TSlotParallelJoinerModelPropsInput,
  tSlotParallelJoinerModelPropsSchema,
} from "./schema"

export function getTSlotParallelJoinerDimensions(
  input: TSlotParallelJoinerModelPropsInput = {},
) {
  const p = tSlotParallelJoinerModelPropsSchema.parse(input)
  return {
    ...p,
    saddleCenterPitch: p.saddleWidth + p.saddleGap,
  }
}
