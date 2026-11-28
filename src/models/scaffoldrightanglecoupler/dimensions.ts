import {
  type ScaffoldRightAngleCouplerModelPropsInput,
  scaffoldRightAngleCouplerModelPropsSchema,
} from "./schema"

export function getScaffoldRightAngleCouplerDimensions(
  input: ScaffoldRightAngleCouplerModelPropsInput = {},
) {
  const p = scaffoldRightAngleCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    webClearanceBetweenTubes: p.centerGap - p.tubeOuterDiameter,
  }
}
