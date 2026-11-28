import {
  type ModularFixtureRailModelPropsInput,
  modularFixtureRailModelPropsSchema,
} from "./schema"

export function getModularFixtureRailDimensions(
  input: ModularFixtureRailModelPropsInput = {},
) {
  const p = modularFixtureRailModelPropsSchema.parse(input)
  return {
    ...p,
    rootWebHeight: p.height - p.toothDepth,
  }
}
