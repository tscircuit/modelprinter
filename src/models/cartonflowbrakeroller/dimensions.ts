import {
  type CartonFlowBrakeRollerModelPropsInput,
  cartonFlowBrakeRollerModelPropsSchema,
} from "./schema"

export function getCartonFlowBrakeRollerDimensions(
  input: CartonFlowBrakeRollerModelPropsInput = {},
) {
  const p = cartonFlowBrakeRollerModelPropsSchema.parse(input)
  return {
    ...p,
    drumInnerDiameter: p.outerDiameter - 2 * p.shellWall,
  }
}
