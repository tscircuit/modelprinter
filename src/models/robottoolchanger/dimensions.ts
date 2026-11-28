import {
  type RobotToolChangerModelPropsInput,
  robotToolChangerModelPropsSchema,
} from "./schema"

export function getRobotToolChangerDimensions(
  input: RobotToolChangerModelPropsInput = {},
) {
  const p = robotToolChangerModelPropsSchema.parse(input)
  return {
    ...p,
    pilotToBallRadialClearance: (p.ballCircleDiameter - p.pilotDiameter) / 2,
  }
}
