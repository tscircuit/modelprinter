import {
  type PipeViseModelPropsInput,
  pipeViseModelPropsSchema,
} from "./schema"

export function getPipeViseDimensions(input: PipeViseModelPropsInput = {}) {
  const p = pipeViseModelPropsSchema.parse(input)
  return {
    ...p,
    throatMarginX: (p.baseWidth - p.pipeCapacity) / 2,
  }
}
