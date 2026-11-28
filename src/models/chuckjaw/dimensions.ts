import {
  type ChuckJawModelPropsInput,
  chuckJawModelPropsSchema,
} from "./schema"

export function getChuckJawDimensions(input: ChuckJawModelPropsInput = {}) {
  const p = chuckJawModelPropsSchema.parse(input)
  return {
    ...p,
    effectiveBodyRootHeight: p.height - p.rackDepth,
  }
}
