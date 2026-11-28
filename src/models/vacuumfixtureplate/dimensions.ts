import {
  type VacuumFixturePlateModelPropsInput,
  vacuumFixturePlateModelPropsSchema,
} from "./schema"

export function getVacuumFixturePlateDimensions(
  input: VacuumFixturePlateModelPropsInput = {},
) {
  const p = vacuumFixturePlateModelPropsSchema.parse(input)
  return {
    ...p,
    floorWebBelowGrooves: p.thickness - p.grooveDepth,
  }
}
