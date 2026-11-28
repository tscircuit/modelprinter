import {
  type TankLegBracketModelPropsInput,
  tankLegBracketModelPropsSchema,
} from "./schema"

export function getTankLegBracketDimensions(
  input: TankLegBracketModelPropsInput = {},
) {
  const p = tankLegBracketModelPropsSchema.parse(input)
  return {
    ...p,
    socketTaperDifference: p.socketEntryWidth - p.socketBottomWidth,
  }
}
