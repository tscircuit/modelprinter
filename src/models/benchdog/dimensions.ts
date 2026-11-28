import {
  type BenchDogModelPropsInput,
  benchDogModelPropsSchema,
} from "./schema"

export function getBenchDogDimensions(input: BenchDogModelPropsInput = {}) {
  const p = benchDogModelPropsSchema.parse(input)
  return {
    ...p,
    overallLength: p.stemLength + p.headHeight,
  }
}
