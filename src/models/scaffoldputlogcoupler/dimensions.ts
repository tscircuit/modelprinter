import {
  type ScaffoldPutlogCouplerModelPropsInput,
  scaffoldPutlogCouplerModelPropsSchema,
} from "./schema"

export function getScaffoldPutlogCouplerDimensions(
  input: ScaffoldPutlogCouplerModelPropsInput = {},
) {
  const p = scaffoldPutlogCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    saddleOuterDiameter: p.tubeOuterDiameter + 2 * p.saddleThickness,
  }
}
