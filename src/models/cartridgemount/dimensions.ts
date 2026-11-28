import {
  type CartridgeMountModelPropsInput,
  cartridgeMountModelPropsSchema,
} from "./schema"

export function getCartridgeMountDimensions(
  input: CartridgeMountModelPropsInput = {},
) {
  const p = cartridgeMountModelPropsSchema.parse(input)
  return {
    ...p,
    usableBarrelChamberLength: p.overallLength - p.frontPlateThickness,
  }
}
