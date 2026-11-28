import {
  type JibCranePivotMountModelPropsInput,
  jibCranePivotMountModelPropsSchema,
} from "./schema"

export function getJibCranePivotMountDimensions(
  input: JibCranePivotMountModelPropsInput = {},
) {
  const p = jibCranePivotMountModelPropsSchema.parse(input)
  return {
    ...p,
    clearSpanBetweenPivotLugs: p.pivotBorePitch - p.pivotBoreDiameter,
  }
}
