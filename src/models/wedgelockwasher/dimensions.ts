import {
  type WedgeLockWasherModelPropsInput,
  wedgeLockWasherModelPropsSchema,
} from "./schema"

export function getWedgeLockWasherDimensions(
  input: WedgeLockWasherModelPropsInput = {},
) {
  const p = wedgeLockWasherModelPropsSchema.parse(input)
  return {
    ...p,
    singleWasherNominalThickness: p.pairHeight / 2,
  }
}
