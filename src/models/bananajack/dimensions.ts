import {
  type BananaJackModelPropsInput,
  bananaJackModelPropsSchema,
} from "./schema"

export function getBananaJackDimensions(input: BananaJackModelPropsInput = {}) {
  const p = bananaJackModelPropsSchema.parse(input)
  return {
    ...p,
    socketWallThickness: (p.mountThreadDiameter - p.boreDiameter) / 2,
  }
}
