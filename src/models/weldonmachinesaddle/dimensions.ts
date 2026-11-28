import {
  type WeldonMachineSaddleModelPropsInput,
  weldonMachineSaddleModelPropsSchema,
} from "./schema"

export function getWeldonMachineSaddleDimensions(
  input: WeldonMachineSaddleModelPropsInput = {},
) {
  const p = weldonMachineSaddleModelPropsSchema.parse(input)
  return {
    ...p,
    saddleOuterDiameter: p.tubeOuterDiameter + 2 * p.saddleThickness,
  }
}
