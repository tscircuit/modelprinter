import {
  type PipeThreadoletModelPropsInput,
  pipeThreadoletModelPropsSchema,
} from "./schema"

export function getPipeThreadoletDimensions(
  input: PipeThreadoletModelPropsInput = {},
) {
  const p = pipeThreadoletModelPropsSchema.parse(input)
  return {
    ...p,
    runPipeRadius: p.runPipeOuterDiameter / 2,
  }
}
