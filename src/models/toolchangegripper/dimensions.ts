import {
  type ToolChangeGripperModelPropsInput,
  toolChangeGripperModelPropsSchema,
} from "./schema"

export function getToolChangeGripperDimensions(
  input: ToolChangeGripperModelPropsInput = {},
) {
  const p = toolChangeGripperModelPropsSchema.parse(input)
  return {
    ...p,
    engagedRidgeDiameter: p.seatInnerDiameter - 2 * p.grooveDepth,
  }
}
