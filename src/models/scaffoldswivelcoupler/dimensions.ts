import {
  type ScaffoldSwivelCouplerModelPropsInput,
  scaffoldSwivelCouplerModelPropsSchema,
} from "./schema"

export function getScaffoldSwivelCouplerDimensions(
  input: ScaffoldSwivelCouplerModelPropsInput = {},
) {
  const p = scaffoldSwivelCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    swivelWebThickness: p.centerGap - p.tubeOuterDiameter,
  }
}
