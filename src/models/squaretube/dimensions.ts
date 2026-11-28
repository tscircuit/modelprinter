import {
  type SquareTubeModelPropsInput,
  squareTubeModelPropsSchema,
} from "./schema"

export function getSquareTubeDimensions(input: SquareTubeModelPropsInput = {}) {
  const p = squareTubeModelPropsSchema.parse(input)
  return {
    ...p,
    innerBoreWidth: p.outerWidth - 2 * p.wallThickness,
  }
}
