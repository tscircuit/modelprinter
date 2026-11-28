import {
  type DieHolderBlockModelPropsInput,
  dieHolderBlockModelPropsSchema,
} from "./schema"

export function getDieHolderBlockDimensions(
  input: DieHolderBlockModelPropsInput = {},
) {
  const p = dieHolderBlockModelPropsSchema.parse(input)
  return {
    ...p,
    dieSeatThrustAnnulus: (p.dieSeatDiameter - p.backBoreDiameter) / 2,
  }
}
