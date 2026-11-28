import {
  type RobotGripperAdapterModelPropsInput,
  robotGripperAdapterModelPropsSchema,
} from "./schema"

export function getRobotGripperAdapterDimensions(
  input: RobotGripperAdapterModelPropsInput = {},
) {
  const p = robotGripperAdapterModelPropsSchema.parse(input)
  return {
    ...p,
    forkOuterSpan: p.forkGap + 2 * p.earThickness,
  }
}
