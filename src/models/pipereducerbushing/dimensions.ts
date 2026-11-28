import {
  type PipeReducerBushingModelPropsInput,
  pipeReducerBushingModelPropsSchema,
} from "./schema"

export function getPipeReducerBushingDimensions(
  input: PipeReducerBushingModelPropsInput = {},
) {
  const p = pipeReducerBushingModelPropsSchema.parse(input)
  return {
    ...p,
    radialNominalStep: (p.outerNominalPipeSize - p.innerNominalPipeSize) / 2,
  }
}
